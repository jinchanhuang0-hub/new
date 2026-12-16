import test from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { canCountWithoutAdCookies, hasAdvertisingConsent, LIMITED_ADS } from "../app/lib/analyticsGate.mjs";
import { ADS_ID, ADS_DESTINATION, syncGoogleConsent } from "../app/lib/googleConsent.mjs";
import { reportInquirySuccess, retryPendingInquiryAds } from "../app/lib/inquiryClient.mjs";
import { appendCoinInquirySource } from "../app/lib/coinInquirySource.mjs";

const env = process.env.NEXT_PUBLIC_VERCEL_ENV;
const previous = { window: globalThis.window, document: globalThis.document };
function setup(analytics = "denied", ads = LIMITED_ADS, pathname = "/custom-medals") {
  process.env.NEXT_PUBLIC_VERCEL_ENV = "production";
  const scripts = [], calls = [], events = [], timers = [], writes = [];
  let visits = 0;
  globalThis.document = {
    title: "private-title", referrer: "https://source.invalid/private?email=customer",
    createElement(type) { assert.equal(type, "script"); return { remove() {} }; },
    head: { appendChild(script) { scripts.push(script); } },
  };
  globalThis.window = {
    document, location: { hostname: "uccrafts.com", pathname, origin: "https://uccrafts.com",
      search: "?gclid=private-click&keyword=private-keyword&email=private-email" },
    __uccraftsAdsChoice: ads, __uccraftsAnalyticsChoice: analytics,
    gtag: (...args) => calls.push(args), dataLayer: events,
    sessionStorage: { removeItem() {}, setItem: (...args) => writes.push(args) },
    setTimeout(fn, ms) { timers.push({fn, ms}); return timers.length; }, clearTimeout() {},
  };
  const req = {
    inquiryId: randomUUID(), pathname, form: { classList: { contains: () => false } },
    navigate() { visits++; },
  };
  const send = () => reportInquirySuccess(req);
  const conversions = () => calls.filter(args => args[0] === "event" && args[1] === "conversion");
  return { scripts, calls, events, timers, writes, req, send, conversions, visits: () => visits };
}

test("no choice, rejection and analytics only never grant limited measurement", () => {
  for (const [a, b] of [[null,null], ["denied","denied"], ["granted","denied"],
      ["granted",null], ["granted","unknown"], [null,LIMITED_ADS]]) {
    const t = setup(a,b);
    assert.equal(canCountWithoutAdCookies(),false);
    t.send();
    t.events[0]?.eventCallback();
    assert.equal(t.visits(),1);
    assert.equal(t.calls.length + t.scripts.length + t.writes.length,0);
    window.__uccraftsAnalyticsChoice = window.__uccraftsAdsChoice = "granted";
    t.send();
    assert.equal(t.conversions().length,0);
  }
});

test("limited counting uses four consent defaults, redaction and one ID-free Ads event on both landings", () => {
  for (const analytics of ["granted", "denied"]) for (const path of ["/custom-medals", "/custom-challenge-coins"]) {
    const t = setup(analytics, LIMITED_ADS, path);
    assert.equal(hasAdvertisingConsent(),false);
    const data = new FormData();
    appendCoinInquirySource(data);
    assert.equal(data.has("coinInquirySource"),false);
    t.send();
    assert.equal(t.scripts.length,1);
    assert.equal(t.scripts[0].referrerPolicy,"no-referrer");
    assert.equal(t.scripts[0].src,"https://www.googletagmanager.com/gtag/js?id=AW-18191902935");
    assert.equal(t.visits(),0);
    assert.deepEqual(t.calls[0].slice(0,2),["consent","default"]);
    const denied = { ad_storage:"denied", analytics_storage:"denied", ad_user_data:"denied", ad_personalization:"denied" };
    assert.deepEqual(t.calls[0][2],{...denied,wait_for_update:500});
    assert.deepEqual(t.calls[1],["set","ads_data_redaction",true]);
    assert.deepEqual(t.calls[2],["set","url_passthrough",false]);
    assert.deepEqual(t.calls.at(-1),["consent","update",{...denied,analytics_storage:analytics}]);
    assert.equal(t.conversions().length,0);
    t.scripts[0].onload();
    assert.equal(t.calls.at(-2)[1], ADS_ID);
    assert.equal(t.calls.at(-2)[2].send_page_view,false);
    assert.equal(t.conversions().length,1);
    const event=t.conversions()[0][2];
    assert.equal(event.send_to, ADS_DESTINATION);
    assert.equal(event.send_to,"AW-18191902935/UsHfCMCF0bcdENfRyeJD");
    assert.equal(event.page_referrer,"");
    assert.equal(event.page_location,"https://uccrafts.com/");
    assert.doesNotMatch(JSON.stringify(t.calls), /private-|transaction_id|@|gclid|gbraid|wbraid|email|keyword|\?foo/);
    assert.ok(!JSON.stringify(t.calls).includes(t.req.inquiryId));
    assert.equal(t.events.length,analytics==="granted"?1:0);
    event.event_callback();
    t.events[0]?.eventCallback();
    t.timers[0].fn();
    assert.equal(t.visits(),1);
    window.__uccraftsAdsChoice=window.__uccraftsAnalyticsChoice="granted";
    t.send();
    window.location.pathname="/lp/custom-metal-gifts/thank-you";
    retryPendingInquiryAds();
    assert.equal(t.conversions().length,1);
    assert.equal(t.writes.length,0);
  }
});

test("limited counting never fires in preview, on localhost, or without a valid receipt", () => {
  for (const kind of ["preview","local","invalid"]) {
    const t=setup();
    if(kind==="preview") process.env.NEXT_PUBLIC_VERCEL_ENV="preview";
    if(kind==="local") window.location.hostname="localhost";
    if(kind==="invalid") t.req.inquiryId="bad-id";
    t.send();
    assert.equal(t.calls.length+t.scripts.length,0);
    assert.equal(t.visits(),1);
  }
});

test("withdrawal, a blocked script, a late load or missing browser API cannot prevent navigation", () => {
  for (const kind of ["revoked","blocked","late","throws"]) {
    const t=setup();
    if(kind==="throws") document.createElement=()=>{throw Error("blocked")};
    t.send();
    if(kind==="revoked") {window.__uccraftsAdsChoice="denied"; t.scripts[0].onload();}
    if(kind==="blocked") t.scripts[0].onerror();
    t.timers[0].fn();
    if(kind==="late") t.scripts[0].onload?.();
    assert.equal(t.visits(),1);
    assert.equal(t.conversions().length + t.writes.length,0);
  }
});

test("the default is queued once, personalization stays denied, and full measurement requires both permissions", () => {
  const t=setup("granted","granted");
  syncGoogleConsent(); syncGoogleConsent();
  assert.equal(t.calls.filter(c=>c[1]==="default").length,1);
  assert.equal(t.calls.at(-1)[2].ad_storage,"granted");
  assert.equal(t.calls.at(-1)[2].ad_personalization,"denied");
  window.__uccraftsAdsChoice=LIMITED_ADS;
  syncGoogleConsent();
  assert.equal(t.calls.at(-1)[2].ad_user_data,"denied");
  assert.equal(t.calls.at(-1)[2].ad_storage,"denied");
  window.__uccraftsAnalyticsChoice="denied";
  syncGoogleConsent();
  assert.ok(Object.values(t.calls.at(-1)[2]).every(x=>x==="denied"));
  assert.equal(t.scripts.length,0);
});

test.after(()=>{
  Object.assign(globalThis,previous);
  if(env===undefined) delete process.env.NEXT_PUBLIC_VERCEL_ENV;
  else process.env.NEXT_PUBLIC_VERCEL_ENV=env;
});
