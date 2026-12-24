// Preview fixture. Extracted from the 06 test build. No SMTP module.
import {receiptStore} from './inquiryReceipts.server.mjs'
const handoff = message => message.simulate()
const unavailable = () => reply(503)
export function makeDelivery(config) {
const storeConfig = () => config
const noStore = { "Cache-Control": "private, no-store" };
const reply = (status, data = {}) =>
  Response.json({ success: status === 200, ...data }, { status, headers: noStore });
const rejected = () => reply(502, {
  retryable: true, message: "Your inquiry could not be sent. Simulated rejection.",
});
const accepted = inquiry_id => reply(200, { inquiry_id, message: "Inquiry sent successfully." });

function receiptResponse(entry, signature) {
  if (!entry) return reply(404);
  if (signature && entry.signature !== signature) {
    return reply(409, { message: "This request ID belongs to a different inquiry." });
  }
  if (entry.state === "accepted") {
    return signature ? accepted(entry.inquiryId) : reply(200, { inquiry_id: entry.inquiryId });
  }
  return entry.state === "rejected" ? rejected() : reply(202);
}

async function sendOnce(requestId, fields, inquiryId, message) {
  const config = storeConfig();
  if (!config) {
    // Preserve the legacy no-ID local development fixture only. Never use
    // a per-instance fallback for deployments or a client expecting recovery.
    if (!requestId && !process.env.VERCEL && !process.env.VERCEL_ENV && process.env.NODE_ENV !== "production") {
      const result = await handoff(message);
      if (result === "accepted") return accepted(inquiryId);
      return result === "rejected" ? rejected() : reply(502);
    }
    return unavailable();
  }
  const store = receiptStore(config);
  const signature = store.fingerprint(fields, message.attachments);
  // Old open tabs without Web Crypto can still coalesce identical content.
  // A legacy key can never be used as an external status lookup token.
  const id = requestId || "legacy:" + signature;
  let complete;
  try {
    complete = await store.claim(id, signature, inquiryId);
  } catch {
    // No send was attempted by this invocation. Never fall back to a local map.
    console.warn("inquiry_receipt_reservation_unavailable");
    return unavailable();
  }
  if (!complete) {
    try {
      const entry = await store.read(id);
      return entry ? receiptResponse(entry, signature) : reply(202);
    } catch { return reply(202); }
  }

  const result = await handoff(message);
  if (result === "unknown") {
    console.warn("inquiry_smtp_unconfirmed", inquiryId);
    return reply(202);
  }
  // An explicit rejection unlocks a NEW submission. For old clients with no
  // request ID, release only their own reservation after certain rejection.
  const stored = await complete(!requestId && result === "rejected" ? "" : result);
  if (!stored) console.warn("inquiry_receipt_write_unconfirmed", inquiryId);
  // A live SMTP acknowledgement is authoritative even if the receipt write
  // fails. Other instances keep the reservation and cannot resend the mail.
  return result === "accepted" ? accepted(inquiryId) : rejected();
}

return {sendOnce,receiptResponse}
}
