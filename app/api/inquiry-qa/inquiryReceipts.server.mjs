// Server only. No form fields, click IDs, artwork or credentials in Redis.
// A reservation outlives both the function deadline and the browser's 10 min
// recovery window. Reads never renew it. All instances use the same primary.
import { createHash, createHmac } from "node:crypto";

export const validRequestId = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const seconds = "1200";
const finish = `
local current = redis.call("GET", KEYS[1])
if current == ARGV[2] then return 1 end
if current ~= ARGV[1] then return 0 end
if ARGV[2] == "" then return redis.call("DEL", KEYS[1]) end
redis.call("SET", KEYS[1], ARGV[2], "EX", ARGV[3])
return 1`;

export function storeConfig(env = process.env) {
  // Do not silently pair one provider's endpoint with another's credential.
  const pair = ["INQUIRY_REDIS_REST", "UPSTASH_REDIS_REST", "KV_REST_API"]
    .find(name => env[name + "_URL"] || env[name + "_TOKEN"]);
  if (!pair) return null;
  const token = env[pair + "_TOKEN"];
  let url;
  try { url = new URL(env[pair + "_URL"]); } catch { return null; }
  if (url.protocol !== "https:" || url.username || url.password || url.port ||
      url.pathname !== "/" || url.search || url.hash || !token || /\s/.test(token) ||
      !/^[a-z0-9-]+(?:\.[a-z0-9-]+)*\.upstash\.io$/i.test(url.hostname)) return null;
  const scope = env.VERCEL_ENV || (env.NODE_ENV === "production" ? "production" : "development");
  if (!/^[a-zA-Z0-9_-]{1,64}$/.test(scope)) return null;
  return { url: url.origin, token, prefix: "uccrafts:inquiry:v1:" + scope + ":" };
}

export function receiptStore(config) {
  if (!config) throw new Error("Shared receipt storage is required");
  const { url, token, prefix } = config;
  const keyFor = id => prefix + createHash("sha256").update(id).digest("hex");
  // A new TLS connection can take longer than a warm Redis operation.
  // Bound each request, and use shorter deadlines for replay-safe writes.
  async function command(parts, timeoutMs = 10_000) {
    const response = await fetch(url, {
      method: "POST", headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
      body: JSON.stringify(parts), cache: "no-store", redirect: "error",
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (!response.ok) throw new Error("Receipt storage unavailable");
    const data = await response.json();
    if (!data || data.error || !Object.hasOwn(data, "result")) throw new Error("Receipt storage error");
    return data.result;
  }

  const read = async id => {
    const raw = await command(["GET", keyFor(id)]);
    if (raw === null) return null;
    const [state, signature, inquiryId, extra] = typeof raw === "string" ? raw.split(":") : [];
    if (!["pending", "accepted", "rejected"].includes(state) || !/^[0-9a-f]{64}$/.test(signature)
        || !validRequestId.test(inquiryId) || extra !== undefined) throw new Error("Malformed receipt");
    return { state, signature, inquiryId };
  };

  function fingerprint(fields, attachments) {
    // Stable across instances. A token rotation cannot change the key for
    // an existing UUID, so an old request still blocks a second send.
    const secret = createHmac("sha256", token).update(prefix + "payload").digest();
    const mac = createHmac("sha256", secret).update(JSON.stringify(fields));
    for (const { filename, contentType, content } of attachments) {
      mac.update(JSON.stringify([filename, contentType, content.length])).update(content);
    }
    return mac.digest("hex");
  }

  async function claim(id, signature, inquiryId) {
    const key = keyFor(id);
    const suffix = ":" + signature + ":" + inquiryId;
    const owner = "pending" + suffix;
    const result = await command(["SET", key, owner, "NX", "EX", seconds]);
    if (result === null) return null;
    if (result !== "OK") throw new Error("Invalid reservation result");
    // Only the holder of this exact reservation may publish a final state.
    // Retrying a failed write is safe. Never retry the mail transport here.
    return async state => {
      const value = state ? state + suffix : "";
      for (let attempt = 0; attempt < 3; attempt++) {
        try {
          const saved = await command(["EVAL", finish, "1", key, owner, value, seconds], attempt ? 3000 : 10_000);
          if (saved === 1) return true;
          if (saved === 0) return false;
        } catch { /* The previous write might already have committed. */ }
        if (attempt < 2) await new Promise(resolve => setTimeout(resolve, 120 * (attempt + 1)));
      }
      return false;
    };
  }
  return { claim, read, fingerprint };
}
