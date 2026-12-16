import test from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { clearPendingInquiryAds, reportInquirySuccess, retryPendingInquiryAds } from "../app/lib/inquiryClient.mjs";

const env = process.env.NEXT_PUBLIC_VERCEL_ENV;
const oldWindow = globalThis.window;
const oldDocument = globalThis.document;
const landingThanks = "/lp/custom-metal-gifts/thank-you";
const origin = "https://uccrafts.com";
const destination = "AW-18191902935/UsHfCMCF0bcdENfRyeJD";

function fixture(pathname = "/contact", thanks = "/thank-you") {
  process.env.NEXT_PUBLIC_VERCEL_ENV = "production";
  const store = new Map();
  const timers = [], calls = [], events = [], navigations = [];
  globalThis.window = {
    location: { origin, hostname: "uccrafts.com", pathname },
    __uccraftsAnalyticsChoice: "granted", __uccraftsAdsChoice: "granted", __uccraftsAdsConfigured: true,
    sessionStorage: {
      getItem: key => store.get(key), setItem: (key, value) => store.set(key, value), removeItem: key => store.delete(key),
    },
    dataLayer: events, gtag: (...args) => calls.push(args),
    setTimeout: (fn, ms) => timers.push({fn, ms}), clearTimeout() {},
  };
  globalThis.document = { referrer: "" };
  const request = {
    inquiryId: randomUUID(), form: { classList: { contains: () => false }, closest: () => null },
    pathname, navigate() {
      navigations.push(thanks);
      document.referrer = origin + pathname + "?gclid=secret&email=buyer@example.com";
      window.location.pathname = thanks;
    },
  };
  return { store, timers, calls, events, navigations, request };
}

test("processed Ads conversion never replays after a successful redirect", () => {
  const t = fixture();
  reportInquirySuccess(t.request);
  t.events[0].eventCallback();
  assert.equal(t.navigations.length, 0);
  assert.ok(t.calls[0][2].event_timeout > t.timers[0].ms);
  t.calls[0][2].event_callback();
  t.timers[0].fn();
  retryPendingInquiryAds();
  assert.equal(t.navigations.length, 1);
  assert.equal(t.store.size, 0);
  assert.equal(t.calls.length, 1);
  assert.equal(t.events.length, 1);
});

test("missing callback gets one bounded, same-ID Ads retry on the matching confirmation page", () => {
  for (const [path, thanks] of [
    ["/contact", "/thank-you"], ["/blog/example", "/thank-you"], ["/products/custom-medals", "/thank-you"],
    ["/custom-challenge-coins", landingThanks], ["/custom-medals", landingThanks],
    ["/custom-belt-buckles", landingThanks], ["/lp/custom-metal-gifts", landingThanks],
  ]) {
    const t = fixture(path, thanks);
    reportInquirySuccess(t.request);
    t.timers[0].fn();
    assert.deepEqual(t.navigations, [thanks]);
    assert.equal(t.store.size, 1);
    assert.doesNotMatch([...t.store.values()][0], /https|gclid|email|buyer|secret|\//);
    window.__uccraftsAdsConfigured = false;
    retryPendingInquiryAds();
    assert.equal(t.calls.length, 1);
    window.__uccraftsAdsConfigured = true;
    retryPendingInquiryAds();
    retryPendingInquiryAds();
    assert.equal(t.calls.length, 2);
    assert.equal(t.calls[0][2].transaction_id, t.request.inquiryId);
    assert.deepEqual(t.calls[1], ["event", "conversion", { send_to: destination, transaction_id: t.request.inquiryId }]);
    assert.equal(t.store.size, 0);
    assert.deepEqual(t.events.map(e => e.event), ["uccrafts_inquiry_success"]);
  }
});

test("unavailable Google script or storage never blocks navigation", () => {
  const t = fixture();
  const send = window.gtag;
  delete window.gtag;
  reportInquirySuccess(t.request);
  t.events[0].eventCallback();
  assert.equal(t.navigations.length, 1);
  assert.equal(t.calls.length, 0);
  window.gtag = send;
  retryPendingInquiryAds();
  assert.equal(t.calls.length, 1);
  const blocked = fixture();
  Object.defineProperty(window, "sessionStorage", { get() { throw new Error("denied"); } });
  window.gtag = () => { throw new Error("blocked"); };
  window.dataLayer.push = () => { throw new Error("blocked"); };
  reportInquirySuccess(blocked.request);
  assert.equal(blocked.navigations.length, 1);
  retryPendingInquiryAds();
});

test("analytics only, refusal, preview and opt-in after the fact do not permit Ads replay", () => {
  for (const choice of ["analytics-only", "denied", "preview"]) {
    const t = fixture();
    if (choice === "analytics-only") window.__uccraftsAdsChoice = "denied";
    if (choice === "denied") window.__uccraftsAnalyticsChoice = "denied";
    if (choice === "preview") process.env.NEXT_PUBLIC_VERCEL_ENV = "preview";
    reportInquirySuccess(t.request);
    t.timers[0]?.fn();
    assert.equal(t.events.length, choice === "analytics-only" ? 1 : 0);
    assert.equal(t.navigations.length, 1);
    assert.equal(t.store.size, 0);
    window.__uccraftsAdsChoice = window.__uccraftsAnalyticsChoice = "granted";
    process.env.NEXT_PUBLIC_VERCEL_ENV = "production";
    retryPendingInquiryAds();
    assert.equal(t.calls.length, 0);
  }
});

test("direct visits, malformed or expired receipts, missing referrers and revoked permissions fail closed", () => {
  const visit = fixture("/thank-you");
  retryPendingInquiryAds();
  assert.equal(visit.calls.length, 0);
  for (const change of [
    () => { document.referrer = ""; },
    () => { document.referrer = "https://example.org/contact"; },
    () => { document.referrer = origin + "/custom-medals"; },
    () => { window.location.pathname = landingThanks; },
    () => { window.__uccraftsAdsChoice = "denied"; },
    () => { window.__uccraftsAnalyticsChoice = "denied"; },
    () => { process.env.NEXT_PUBLIC_VERCEL_ENV = "preview"; },
    () => clearPendingInquiryAds(),
    (store, key) => store.set(key, "not-json"),
    (store, key) => store.set(key, JSON.stringify({ ...JSON.parse(store.get(key)), at: Date.now() - 121000 })),
    (store, key) => store.set(key, JSON.stringify({ ...JSON.parse(store.get(key)), id: "buyer@example.com" })),
  ]) {
    const t = fixture();
    reportInquirySuccess(t.request);
    t.timers[0].fn();
    change(t.store, [...t.store.keys()][0]);
    retryPendingInquiryAds();
    assert.equal(t.calls.length, 1);
    assert.equal(t.store.size, 0);
  }
});

test.after(() => {
  if (env === undefined) delete process.env.NEXT_PUBLIC_VERCEL_ENV;
  else process.env.NEXT_PUBLIC_VERCEL_ENV = env;
  globalThis.window = oldWindow;
  globalThis.document = oldDocument;
});
