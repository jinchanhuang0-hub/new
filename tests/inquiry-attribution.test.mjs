import test from "node:test";
import assert from "node:assert/strict";
import {
  updateCoinInquirySource, appendCoinInquirySource, coinSourceMailFields,
} from "../app/lib/coinInquirySource.mjs";

function browser(t, path = "/", query = "", referrer = "") {
  const storage = new Map();
  const win = {
    location: { pathname: path, search: query },
    document: { referrer },
    __uccraftsAnalyticsChoice: "granted",
    __uccraftsAdsChoice: "granted",
    sessionStorage: {
      getItem: key => storage.get(key) ?? null,
      setItem: (key, value) => storage.set(key, value),
      removeItem: key => storage.delete(key),
    },
  };
  globalThis.window = win;
  t.after(() => { delete globalThis.window; });
  return { win, storage };
}

function submit(data = new FormData()) {
  appendCoinInquirySource(data);
  return coinSourceMailFields(data, "https://uccrafts.com" + window.location.pathname);
}

test("all inquiry paths accept Google click IDs, with safe landing and ValueTrack fields", t => {
  const { win } = browser(t);
  for (const path of ["/", "/custom-medals", "/custom-challenge-coins", "/lp/custom-metal-gifts", "/products/custom-medals", "/contact"]) {
    win.location.pathname = path;
    for (const key of ["gclid", "gbraid", "wbraid"]) {
      win.location.search = "?" + key + "=Case_~.ID&campaignid=12345&adgroupid=99&keyword=custom+medals&matchtype=p&network=g&device=m&creative=123";
      const { summary, headers, rows } = submit();
      assert.equal(summary, "检测到 Google 广告标识");
      assert.equal(headers["X-Uccrafts-" + key], "Case_~.ID");
      assert.equal(headers["X-Uccrafts-Landing-Path"], path);
      assert.deepEqual(rows.map(row => row[1]), [path, "12345", "99", "custom medals", "p", "g", "m", "123"]);
      assert.doesNotMatch(JSON.stringify(rows), /Case_~.ID/);
    }
  }
});

test("same-tab attribution survives SPA navigation and reload, and never merges two campaigns", t => {
  const { win } = browser(t, "/custom-medals", "?wbraid=A9&campaignid=112", "https://www.google.com/search?q=private");
  updateCoinInquirySource();
  win.location = { pathname: "/products/custom-medals", search: "" };
  updateCoinInquirySource();
  win.document = { referrer: "https://uccrafts.com/products/custom-medals" };
  win.location = { pathname: "/contact", search: "" };
  assert.deepEqual(submit().headers, {
    "X-Uccrafts-wbraid": "A9", "X-Uccrafts-campaignid": "112", "X-Uccrafts-Landing-Path": "/custom-medals",
  });
  win.location = { pathname: "/lp/custom-metal-gifts", search: "?utm_source=newsletter&utm_campaign=团体奖牌" };
  const next = submit();
  assert.equal(next.summary, "仅有来源参数");
  assert.deepEqual(next.headers, {
    "X-Uccrafts-utm-source": "newsletter", "X-Uccrafts-utm-campaign": encodeURIComponent("团体奖牌"),
    "X-Uccrafts-Landing-Path": "/lp/custom-metal-gifts",
  });
  win.location.search = "?campaignid=113&keyword=custom+pins";
  assert.equal(submit().summary, "仅有来源参数");
  win.location.search = "?campaignid={campaignid}&gclid=bad%0Avalue";
  assert.equal(submit(), null);
});

test("no consent, single consent, and revocation clear attribution, including previously populated form data", t => {
  const { win, storage } = browser(t, "/contact", "?gclid=abcdef&campaignid=123");
  const data = new FormData();
  for (const [analytics, ads] of [[null, null], ["granted", "denied"], ["denied", "granted"]]) {
    win.__uccraftsAnalyticsChoice = analytics;
    win.__uccraftsAdsChoice = ads;
    assert.equal(submit(data), null);
    assert.equal(data.has("coinInquirySource"), false);
    assert.equal(storage.size, 0);
  }
  win.__uccraftsAdsChoice = win.__uccraftsAnalyticsChoice = "granted";
  assert.ok(submit(data).headers["X-Uccrafts-gclid"]);
  win.__uccraftsAdsChoice = "denied";
  assert.equal(submit(data), null);
  assert.equal(storage.size, 0);
  assert.equal(data.has("coinInquirySource"), false);
  win.__uccraftsAdsChoice = "granted";
  win.location.search = "";
  assert.equal(submit(), null);
});

test("expiry is measured from the landing, including when the tagged page is left open", t => {
  const { storage, win } = browser(t, "/custom-medals", "?gbraid=Tagged");
  let now = 1_800_000_000_000;
  t.mock.method(Date, "now", () => now);
  updateCoinInquirySource();
  now += 29 * 60 * 1000;
  assert.ok(submit());
  now += 60 * 1000;
  assert.equal(submit(), null);
  assert.equal(storage.size, 0);
  assert.equal(submit(), null);
  win.location.search = "?gbraid=New";
  assert.equal(submit().headers["X-Uccrafts-gbraid"], "New");
});

test("a new external visit supersedes an earlier ad without forwarding arbitrary hostnames or URLs", t => {
  const { win, storage } = browser(t, "/custom-medals", "?gclid=Old");
  updateCoinInquirySource();
  win.location = { pathname: "/products/custom-medals", search: "" };
  win.document = { referrer: "https://www.google.co.uk/search?q=private" };
  assert.match(submit().summary, /Google 搜索引荐/);
  win.location.pathname = "/contact";
  assert.deepEqual(submit().headers, { "X-Uccrafts-Landing-Path": "/products/custom-medals" });
  win.document = { referrer: "https://google.com.private.example/foo?name=secret" };
  assert.equal(submit().summary, "外部网站引荐");
  assert.doesNotMatch(JSON.stringify([...storage.values()]), /private|secret|Old/);
  win.document = { referrer: "https://tagassistant.google.com/" };
  assert.equal(submit().summary, "后台或调试工具引荐");
});

test("a restored page reads the newer campaign and does not replay a stale parameter", t => {
  const { win } = browser(t, "/custom-medals", "?gclid=Old");
  const firstDocument = win.document;
  updateCoinInquirySource();
  win.document = { referrer: "" };
  win.location = { pathname: "/lp/custom-metal-gifts", search: "?gclid=New" };
  updateCoinInquirySource();
  win.document = firstDocument;
  win.location = { pathname: "/custom-medals", search: "?gclid=Old" };
  updateCoinInquirySource({ persisted: true });
  assert.equal(submit().headers["X-Uccrafts-gclid"], "New");
});

test("blocked storage keeps measurement optional and a consented page can still include its own source", t => {
  const { win } = browser(t, "/custom-medals", "?wbraid=Good");
  Object.defineProperty(win, "sessionStorage", { get() { throw new Error("blocked"); } });
  assert.equal(submit().headers["X-Uccrafts-wbraid"], "Good");
  win.__uccraftsAnalyticsChoice = "denied";
  assert.equal(submit(), null);
});

test("server revalidates unknown, private, invalid and oversized fields before creating mail headers or rows", () => {
  const form = new FormData();
  form.set("coinInquirySource", JSON.stringify({
    gclid: "bad\r\nBcc: private", gbraid: "bad id", email: "private", utm_source: "private@example.com",
    utm_medium: "https://private.example", utm_term: "\ud800", utm_content: "ع".repeat(130),
    landingPath: "//private.example/?q=secret", matchtype: "{matchtype}", device: "all", network: "123",
    keyword: "<script>", adgroupid: "x", creative: true, campaignid: "777", referral: "private.example",
  }));
  const mail = coinSourceMailFields(form, "https://uccrafts.com/contact");
  assert.deepEqual(mail.headers, { "X-Uccrafts-campaignid": "777" });
  assert.deepEqual(mail.rows, [["广告系列 ID", "777"]]);
  assert.equal(mail.summary, "仅有来源参数");
  form.set("coinInquirySource", "a".repeat(4097));
  assert.equal(coinSourceMailFields(form, "https://uccrafts.com/custom-medals"), null);
});
