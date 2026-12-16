import { hasAdvertisingConsent, hasAnalyticsConsent } from "./analyticsGate.mjs";

// Keep the original form field and export names for both generations of forms.
const storageKey = "uccrafts_coin_inquiry_source";
const formField = "coinInquirySource";
const ttl = 30 * 60 * 1000;
const pageState = new WeakMap();
const clickKeys = ["gclid", "gbraid", "wbraid"];
const labels = {
  campaignid: "广告系列 ID", adgroupid: "广告组 ID", keyword: "匹配关键词",
  matchtype: "匹配方式", network: "投放网络", device: "设备", creative: "广告素材 ID",
  utm_source: "UTM 来源", utm_medium: "UTM 媒介", utm_campaign: "UTM 活动",
  utm_term: "UTM 关键词", utm_content: "UTM 内容", utm_id: "UTM ID",
};
const keys = [...clickKeys, ...Object.keys(labels)];
const patterns = new Map([
  ...clickKeys.map(key => [key, /^[A-Za-z0-9_.~-]+$/]),
  ...["campaignid", "adgroupid", "creative"].map(key => [key, /^\d{1,20}$/]),
  ["matchtype", /^[bpe]$/], ["network", /^[a-z]{1,6}$/], ["device", /^[ctmo]$/],
]);
const textPattern = /^[\p{L}\p{M}\p{N} ._~+&'(),\[\]-]+$/u;

function tagsFrom(params) {
  const result = {};
  for (const key of keys) {
    const value = params.get(key);
    if (typeof value !== "string" || !value.trim() || value.length > 250) continue;
    if (!(patterns.get(key) || textPattern).test(value) || new TextEncoder().encode(value).length > 250) continue;
    result[key] = value;
  }
  return result;
}

function safePath(path) {
  if (typeof path !== "string" || path.length > 240 || !/^\/(?:[a-zA-Z0-9_-]+\/)*[a-zA-Z0-9_-]*$/.test(path)) return "";
  return path.replace(/\/$/, "") || "/";
}

// Only store a fixed category. Never send a raw referrer, query string or arbitrary host.
const referrals = new Map([
  ["google", "Google 搜索引荐（付费或自然未确认）"], ["search", "其他搜索引荐"],
  ["social", "社交媒体引荐"], ["internal", "后台或调试工具引荐"], ["other", "外部网站引荐"],
]);
function referralFrom(url) {
  if (!url) return "";
  try {
    const { protocol, hostname } = new URL(url);
    if (!/^https?:$/.test(protocol) || /^(www\.)?uccrafts\.com$/.test(hostname)) return "";
    if (/^(tagassistant|ads|search)\.google\.com$|^(localhost|127\.0\.0\.1|qiye\.aliyun\.com)$/.test(hostname)) return "internal";
    if (/^(www\.)?google\.(com|[a-z]{2}|co\.[a-z]{2}|com\.[a-z]{2})$/.test(hostname)) return "google";
    if (/(^|\.)(bing\.com|duckduckgo\.com|search\.yahoo\.com|baidu\.com)$/.test(hostname)) return "search";
    if (/(^|\.)(facebook\.com|instagram\.com|linkedin\.com|t\.co|youtube\.com)$/.test(hostname)) return "social";
    return "other";
  } catch { return ""; }
}

function parseRecord(raw) {
  if (typeof raw !== "string" || raw.length > 4096) return {};
  try {
    const value = JSON.parse(raw);
    if (value && typeof value === "object" && !Array.isArray(value)) return value;
  } catch { /* Optional metadata cannot block a submission. */ }
  return {};
}

function readRecord() {
  try {
    const saved = parseRecord(window.sessionStorage.getItem(storageKey));
    if (!Number.isFinite(saved.at)) return null;
    const tags = tagsFrom(new Map(Object.entries(saved)));
    const fields = { landingPath: safePath(saved.landingPath), at: saved.at };
    if (Object.keys(tags).length) return { ...tags, ...fields };
    if (referrals.has(saved.referral)) return { referral: saved.referral, ...fields };
  } catch { /* The tab may block storage. */ }
  return null;
}

function saveRecord(record) {
  try {
    if (record) window.sessionStorage.setItem(storageKey, JSON.stringify(record));
    else window.sessionStorage.removeItem(storageKey);
  } catch { /* When storage is blocked, retain only in this document. */ }
}

export function updateCoinInquirySource(event) {
  if (typeof window === "undefined") return;
  const doc = window.document || window;
  if (!hasAnalyticsConsent() || !hasAdvertisingConsent()) {
    pageState.delete(doc);
    saveRecord(null);
    return;
  }
  try {
    const state = pageState.get(doc);
    const params = new URLSearchParams(window.location.search);
    const tags = tagsFrom(params);
    const tagged = keys.some(key => params.has(key));
    const signature = tagged ? JSON.stringify(tags) : "";
    // document.referrer is unchanged on internal Next.js navigation.
    const referral = state ? "" : referralFrom(doc.referrer);
    // A restored document can follow a newer campaign in the same tab.
    let record = state && !event?.persisted ? state.record : readRecord();
    const now = Date.now();
    if (record && (record.at > now || now - record.at >= ttl)) {
      record = null;
      saveRecord(null);
    }
    if ((tagged && signature !== state?.signature) || referral) {
      // A new tagged entry replaces the complete previous set. Never combine campaigns.
      const landingPath = safePath(window.location.pathname);
      if (Object.keys(tags).length) record = { ...tags, landingPath, at: now };
      else if (referral) record = { referral, landingPath, at: now };
      else record = null;
      saveRecord(record);
    }
    pageState.set(doc, { signature, record });
    return record;
  } catch { return; }
}

export function appendCoinInquirySource(data) {
  try {
    data.delete?.(formField);
    const record = updateCoinInquirySource();
    if (record) data.set(formField, JSON.stringify(record));
  } catch { /* The buyer must always be able to send the inquiry. */ }
}

export function coinSourceMailFields(formData, pageUrl) {
  const record = parseRecord(formData.get(formField));
  const tags = tagsFrom(new Map(Object.entries(record)));
  const entries = Object.entries(tags);
  const referral = referrals.get(record.referral);
  if (!entries.length && !referral) {
    // Preserve the original coin landing fallback for older clients.
    try {
      if (safePath(new URL(pageUrl).pathname) === "/custom-challenge-coins") {
        return { summary: "来源未确认", headers: {} };
      }
    } catch {}
    return null;
  }

  const hasClickId = clickKeys.some(key => tags[key]);
  const summary = hasClickId ? "检测到 Google 广告标识" : entries.length ? "仅有来源参数" : referral;
  const headers = Object.fromEntries(entries.map(([key, value]) =>
    ["X-Uccrafts-" + key.replaceAll("_", "-"), encodeURIComponent(value)]));
  const rows = [];
  const landing = safePath(record.landingPath);
  if (landing) {
    headers["X-Uccrafts-Landing-Path"] = landing;
    rows.push(["来源落地页", landing]);
  }
  // Click IDs stay in the original mail headers, away from quoted email bodies.
  for (const [key, label] of Object.entries(labels)) {
    if (tags[key]) rows.push([label, tags[key]]);
  }
  return { summary, headers, rows };
}
