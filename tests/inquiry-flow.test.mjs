import test from "node:test";
import assert from "node:assert/strict";
import nodemailer from "nodemailer";
import { POST } from "../app/api/inquiry/route.js";
import { LIMITED_ADS } from "../app/lib/analyticsGate.mjs";
import { updateCoinInquirySource } from "../app/lib/coinInquirySource.mjs";
import { reportInquirySuccess, submitInquiryForm } from "../app/lib/inquiryClient.mjs";

const native = { FormData, fetch, window: globalThis.window, document: globalThis.document };
const env = { NEXT_PUBLIC_VERCEL_ENV: "production", SMTP_HOST: "mock.invalid", SMTP_USER: "mock", SMTP_PASS: "mock" };
const savedEnv = Object.fromEntries(Object.keys(env).map(key => [key, process.env[key]]));
const originalTransport = nodemailer.createTransport;
const origin = "https://uccrafts.com";
let host = 100;

// Keep the real multipart request parser, API, mail formatter and client success
// handler. Only the browser, HTTP transport, SMTP and analytics sinks are fake.
async function run({
  landing = "/contact", submitAt = landing, analytics = "granted", ads = "granted",
  key = "gclid", invalid = false, smtpFailure = false, revoke = false,
} = {}) {
  Object.assign(process.env, env);
  const events = [], calls = [], messages = [], navigations = [], requests = [];
  const storage = new Map();
  const scripts = [];
  globalThis.document = {
    title: "Request a quote", referrer: "",
    createElement() { return {}; },
    head: { appendChild(node) { scripts.push(node); } },
  };
  globalThis.window = {
    document,
    location: {
      origin, hostname: "uccrafts.com", pathname: landing, assign: path => navigations.push(path),
      search: "?" + key + "=private-click-1&campaignid=908070&keyword=custom+medals&device=m&matchtype=p&network=g&utm_source=google&utm_medium=cpc&utm_campaign=medals_1125&extra=private-query",
    },
    sessionStorage: {
      getItem: key => storage.get(key), setItem: (key, value) => storage.set(key, value),
      removeItem: key => storage.delete(key),
    },
    __uccraftsAnalyticsChoice: analytics, __uccraftsAdsChoice: ads,
    dataLayer: events, gtag: (...args) => calls.push(args), setTimeout() {}, clearTimeout() {},
  };
  updateCoinInquirySource();
  if (revoke) window.__uccraftsAdsChoice = "denied";
  if (submitAt !== landing) {
    window.location.pathname = submitAt;
    window.location.search = "";
    window.document = globalThis.document = { title: "Contact", referrer: origin + landing };
  }
  globalThis.FormData = class extends native.FormData {
    constructor(form) {
      super();
      if (form) for (const [key, value] of Object.entries(form.fields)) this.set(key, value);
    }
  };
  nodemailer.createTransport = () => ({
    async sendMail(message) {
      if (smtpFailure) throw new Error("mock SMTP failure");
      messages.push(message);
      return { accepted: ["sales@example.invalid"] };
    },
  });
  globalThis.fetch = async (path, options) => {
    const request = new Request(origin + path, {
      ...options, headers: { "x-forwarded-for": "192.0.2." + host++ },
    });
    const response = await POST(request);
    requests.push({ path, status: response.status, body: await response.clone().json() });
    return response;
  };
  const form = {
    fields: { name: "Example Buyer", email: invalid ? "invalid" : "buyer@example.invalid", country: "UK", product: "Medals" },
    querySelector: () => null, classList: { contains: () => false }, closest: () => null, reset() {},
  };
  await Promise.all([submitInquiryForm(form), submitInquiryForm(form)]);
  assert.equal(requests.length, 1);
  const [{ path, status, body }] = requests;
  assert.equal(path, "/api/inquiry");
  if (body.success) {
    reportInquirySuccess({ inquiryId: body.inquiry_id, form, pathname: submitAt, navigate() {} });
    events.find(e => e.event === "uccrafts_inquiry_success")?.eventCallback();
    scripts[0]?.onload?.();
    calls.find(c => c[0] === "event" && c[1] === "conversion")?.[2].event_callback();
  }
  assert.doesNotMatch(JSON.stringify({ events, calls }), /Example Buyer|buyer@|private-click|private-query/);
  return { events, calls, messages, navigations, status, body, storage, scripts };
}

test("a single accepted inquiry ties the email and Ads to the same API ID, never to a raw click ID", async () => {
  for (const [landing, key] of [
    ["/contact", "gclid"], ["/custom-medals", "wbraid"], ["/lp/custom-metal-gifts", "gbraid"],
  ]) {
    const { events, calls, messages, navigations, status, body } = await run({ landing, key, submitAt: "/contact" });
    assert.equal(status, 200);
    assert.equal(messages.length, 1);
    const [mail] = messages;
    assert.equal(mail.headers["X-Uccrafts-" + key], "private-click-1");
    assert.equal(mail.headers["X-Uccrafts-Landing-Path"], landing);
    assert.equal(mail.headers["X-Uccrafts-campaignid"], "908070");
    assert.equal(mail.headers["X-Uccrafts-keyword"], "custom%20medals");
    for (const part of [mail.html, mail.text]) {
      assert.ok(part.includes(body.inquiry_id));
      assert.ok(part.includes(landing));
      assert.ok(part.includes(origin + "/contact"));
      assert.match(part, /检测到 Google 广告标识/);
      assert.match(part, /908070/);
      assert.match(part, /custom medals/);
      assert.match(part, /11.25-奖牌-欧洲/);
      assert.match(part, /手机/);
      assert.match(part, /词组匹配/);
      assert.match(part, /Google 搜索/);
      assert.doesNotMatch(part, /private-click|private-query/);
    }
    assert.deepEqual(events.map(e => e.event), ["uccrafts_inquiry_submit_attempt", "uccrafts_inquiry_success"]);
    assert.equal(events[1].form_id, "contact_main");
    assert.ok(!JSON.stringify(events).includes(body.inquiry_id));
    assert.equal(calls.length, 1);
    assert.deepEqual(calls[0].slice(0, 2), ["event", "conversion"]);
    assert.equal(calls[0][2].transaction_id, body.inquiry_id);
    assert.deepEqual(navigations, ["/thank-you"]);
  }
});

test("absent, refused or withdrawn permission never prevents email and never exports ad identifiers", async () => {
  for (const options of [
    { analytics: null, ads: null }, { analytics: "denied", ads: "denied" }, { ads: "denied" }, { revoke: true },
  ]) {
    const { events, calls, messages, status, navigations, storage } = await run(options);
    assert.equal(status, 200);
    assert.equal(messages.length, 1);
    assert.match(messages[0].text, /来源未确认/);
    assert.doesNotMatch(JSON.stringify(messages), /private-click|private-query|908070|X-Uccrafts-gclid/);
    assert.equal(storage.size, 0);
    assert.equal(calls.length, 0);
    assert.equal(events.filter(e => e.event === "uccrafts_inquiry_success").length, options.analytics === undefined ? 1 : 0);
    assert.deepEqual(navigations, ["/thank-you"]);
  }
});

test("rejection and SMTP failure never create a success event, retry receipt or conversion", async () => {
  for (const [options, code] of [[{ invalid: true }, 400], [{ smtpFailure: true }, 502]]) {
    const { events, calls, messages, navigations, status, body, storage } = await run(options);
    assert.equal(status, code);
    assert.equal(body.inquiry_id, undefined);
    assert.deepEqual(events.map(e => e.event), ["uccrafts_inquiry_submit_attempt", "uccrafts_inquiry_submit_error"]);
    assert.equal(calls.length + messages.length + navigations.length, 0);
    assert.equal(storage.has("uccrafts_pending_inquiry_ads"), false);
  }
});

test("limited ad consent sends a single ID-free count only after mail acceptance", async () => {
  for (const analytics of ["granted", "denied"]) {
    for (const failure of [{}, { invalid: true }, { smtpFailure: true }]) {
      const result = await run({ analytics, ads: LIMITED_ADS, ...failure });
      const accepted = !failure.invalid && !failure.smtpFailure;
      assert.equal(result.messages.length, Number(accepted));
      assert.equal(result.navigations.length, Number(accepted));
      assert.equal(result.storage.size, 0);
      assert.equal(result.scripts.length, Number(accepted));
      assert.doesNotMatch(JSON.stringify(result.messages), /private-click|908070|X-Uccrafts-gclid/);
      const signals = result.calls.filter(c => c[1] === "conversion");
      assert.equal(signals.length, Number(accepted));
      assert.doesNotMatch(JSON.stringify(result.calls), /transaction_id|private-click|gclid|908070/);
      if (accepted) assert.ok(!JSON.stringify(result.calls).includes(result.body.inquiry_id));
      assert.equal(result.events.filter(e => e.event === "uccrafts_inquiry_success").length,
        Number(accepted && analytics === "granted"));
    }
  }
});

test.after(() => {
  Object.assign(globalThis, native);
  nodemailer.createTransport = originalTransport;
  for (const [key, value] of Object.entries(savedEnv)) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
});
