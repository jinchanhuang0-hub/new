import test from "node:test";
import assert from "node:assert/strict";
import { installInquiryAnalytics } from "../app/lib/inquiryAnalytics.mjs";

test("contact clicks target only the GA4 stream, once per channel, without link or inquiry details", t => {
  const old = process.env.NEXT_PUBLIC_VERCEL_ENV;
  process.env.NEXT_PUBLIC_VERCEL_ENV = "production";
  const calls = [];
  const events = {};
  globalThis.window = {
    __uccraftsAnalyticsChoice: "granted", __uccraftsAdsChoice: "denied",
    location: { hostname: "uccrafts.com", pathname: "/contact" },
    gtag: (...args) => calls.push(args), dataLayer: [],
  };
  t.after(() => {
    delete globalThis.window;
    if (old === undefined) delete process.env.NEXT_PUBLIC_VERCEL_ENV;
    else process.env.NEXT_PUBLIC_VERCEL_ENV = old;
  });
  const cleanup = installInquiryAnalytics({
    addEventListener: (key, fn) => { events[key] = fn; },
    removeEventListener: key => { delete events[key]; },
  });
  function click(href, floating = false) {
    const element = {
      matches: s => s === "a" || (s === ".whatsapp-float" && floating),
      getAttribute: s => s === "href" ? href : null, closest: () => null,
    };
    events.click({target: {closest: () => element}});
  }
  click("https://api.whatsapp.com/send?phone=123456&text=secret", true);
  click("https://wa.me/123456");
  click("mailto:private@example.org");
  click("tel:123456");
  click("https://wa.me.other.example/123456");
  window.__uccraftsAnalyticsChoice = "denied";
  click("tel:123456");
  assert.deepEqual(calls.map(c => c[1]), ["whatsapp_click","whatsapp_click","email_click","phone_click"]);
  assert.ok(calls.every(c => c[2].send_to === "G-4BPKLZFWYH"));
  assert.doesNotMatch(JSON.stringify([calls,window.dataLayer]), /123456|secret|private|generate_lead|conversion|AW-/);
  cleanup();
});
