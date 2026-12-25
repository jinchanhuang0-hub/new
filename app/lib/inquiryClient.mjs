import { canCountWithoutAdCookies, canSendProductionAnalytics, hasAdvertisingConsent } from "./analyticsGate.mjs";
import { ADS_DESTINATION, sendLimitedQuote } from "./googleConsent.mjs";
import { appendCoinInquirySource } from "./coinInquirySource.mjs";
import {
  inquiryPageType, inquiryFormId, inquiryHttpErrorCode,
  reportInquirySubmitAttempt, reportInquiryError, reportInquiryValidationError,
} from "./inquiryAnalytics.mjs";

const pendingForms = new WeakSet();
const reportedInquiryIds = new Set();
const pendingAdsKey = "uccrafts_pending_inquiry_ads";
const receiptLifetime = 120_000;
const serverId = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const canReportAds = () => canSendProductionAnalytics() && hasAdvertisingConsent();
const cleanPath = (path = "") => path.replace(/\/$/, "") || "/";
const thankYou = "/thank-you";
const keychainThankYou = "/custom-keychains/thank-you";
const campaignThankYou = "/lp/custom-metal-gifts/thank-you";

export function clearPendingInquiryAds() {
  try { window.sessionStorage.removeItem(pendingAdsKey); } catch { /* Storage is optional. */ }
}

// Written only after the API confirmed delivery and only when the Ads callback
// was missing at navigation. Never persist form fields, URLs or click IDs here.
function rememberUnconfirmedAds(id, pathname) {
  if (!serverId.test(id) || !canReportAds()) return;
  try {
    const type = inquiryPageType(cleanPath(pathname));
    window.sessionStorage.setItem(pendingAdsKey, JSON.stringify({ id, type, at: Date.now() }));
  } catch { /* A storage failure must not block navigation. */ }
}

// Called by the Ads script's load handler. An ordinary visit, reload or copied
// thank-you link is never a conversion. The original GA4 event is never replayed.
export function retryPendingInquiryAds() {
  if (!canReportAds()) {
    clearPendingInquiryAds();
    return;
  }
  const path = cleanPath(window.location.pathname);
  if (path !== thankYou && path !== campaignThankYou && path !== keychainThankYou) return;
  if (!window.__uccraftsAdsConfigured || typeof window.gtag !== "function") return;
  try {
    const raw = window.sessionStorage.getItem(pendingAdsKey);
    if (!raw) return;
    // Consume before dispatch so repeated load handlers cannot re-send the receipt.
    window.sessionStorage.removeItem(pendingAdsKey);
    const { id, type, at } = JSON.parse(raw);
    const age = Date.now() - at;
    if (typeof id !== "string" || !serverId.test(id) || !Number.isSafeInteger(at)
        || age < 0 || age > receiptLifetime || typeof type !== "string") return;
    const from = new URL(document.referrer);
    if (from.origin !== window.location.origin || inquiryPageType(cleanPath(from.pathname)) !== type) return;
    const target = type === "custom_keychains_lp" ? keychainThankYou
      : type.endsWith("_lp") ? campaignThankYou : thankYou;
    if (path !== target) return;
    window.gtag("event", "conversion", { send_to: ADS_DESTINATION, transaction_id: id });
  } catch { /* Invalid receipts, hidden referrers or blocked tags end this attempt. */ }
}

export const reportInquirySuccess = ({ inquiryId, form, pathname, navigate = () => window.location.assign("/thank-you") }) => {
  if (typeof inquiryId !== "string" ||
      !/^[a-zA-Z0-9_-]{1,64}$/.test(inquiryId) || reportedInquiryIds.has(inquiryId)) {
    navigate();
    return;
  }
  // A later change of permission must not upgrade a previous submission.
  reportedInquiryIds.add(inquiryId);
  const analyticsAllowed = canSendProductionAnalytics();
  const limited = canCountWithoutAdCookies() && serverId.test(inquiryId);
  if (!analyticsAllowed && !limited) { navigate(); return; }
  if (analyticsAllowed) clearPendingInquiryAds();
  // The website owns Ads conversion reporting. Do not enable a second GTM
  // conversion tag for this same success event and destination.
  const adsAllowed = analyticsAllowed && hasAdvertisingConsent();
  const sendAds = adsAllowed && typeof window.gtag === "function";
  let adsProcessed = false;
  let navigated = false;
  let cancelLimited;
  const go = () => {
    if (navigated) return;
    navigated = true;
    cancelLimited?.();
    if (adsAllowed && !adsProcessed) rememberUnconfirmedAds(inquiryId, pathname);
    navigate();
  };

  let analyticsDone = !analyticsAllowed;
  let adsDone = !sendAds && !limited;
  const finish = () => {
    if (analyticsDone && adsDone) { window.clearTimeout(fallback); go(); }
  };

  // GTM may never run (blocked, slow, or missing). Navigation is independent of its callback.
  const fallback = window.setTimeout(go, sendAds || limited ? 2000 : 800);
  if (limited) {
    const complete = () => { adsDone = true; finish(); };
    try { cancelLimited = sendLimitedQuote(complete); } catch { complete(); }
  } else if (sendAds) {
    try {
      window.gtag("event", "conversion", {
        send_to: ADS_DESTINATION,
        transaction_id: inquiryId,
        event_callback: () => { adsProcessed = true; adsDone = true; finish(); },
        // Let navigation win over an automatic tag timeout. A callback signals
        // command processing, not confirmed attribution in the Ads account.
        event_timeout: 3000,
      });
    } catch { adsDone = true; }
  }
  if (!analyticsAllowed) return;
  try {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "uccrafts_inquiry_success",
      form_id: inquiryFormId(form, pathname),
      page_type: inquiryPageType(pathname),
      eventCallback: () => {
        analyticsDone = true;
        finish();
      },
      eventTimeout: 750,
    });
  } catch {
    analyticsDone = true;
    finish();
  }
};

export const submitInquiryForm = async (form, {
  notice,
  button = form.querySelector('button[type="submit"]'),
  sendingColor = "var(--navy)",
  errorColor = "#b42318",
} = {}) => {
  if (pendingForms.has(form)) return;
  // Native submit events already passed validation; also protect direct callers.
  if (form.checkValidity && !form.checkValidity()) {
    reportInquiryValidationError(form);
    return;
  }
  pendingForms.add(form);
  const originalButtonText = button?.textContent;
  let errorCode = "preparation_failed";

  try {
    const data = new FormData(form);
    appendCoinInquirySource(data);
    // Query strings may contain personal information. The page path is enough for the email.
    data.set("pageUrl", `${window.location.origin}${window.location.pathname}`);
    data.set("pageTitle", document.title);
    if (notice) {
      notice.style.color = sendingColor;
      notice.textContent = "Sending your inquiry...";
    }
    if (button) {
      button.disabled = true;
      button.textContent = "Sending...";
    }
    // Exactly one attempt per validated request; the pending lock rejects repeats.
    reportInquirySubmitAttempt(form);
    errorCode = "network_error";
    const response = await fetch("/api/inquiry", { method: "POST", body: data });
    errorCode = response.ok ? "invalid_confirmation" : inquiryHttpErrorCode(response.status);
    const result = await response.json().catch(() => ({}));
    if (!response.ok || result.success !== true || typeof result.inquiry_id !== "string" || !result.inquiry_id) {
      throw new Error(response.status === 413
        ? "Attachments must total 4 MB or less. Remove attachments and submit your inquiry again, then email the original design files to our sales team when they contact you."
        : response.ok
          ? "Inquiry confirmation was incomplete. Please contact our sales team before submitting again."
          : result.message || "Inquiry could not be sent. Please email ceo@chinauniquepin.com directly.");
    }
    if (notice) {
      notice.style.color = sendingColor;
      notice.textContent = "Thank you for your inquiry. Redirecting...";
    }
    form.reset();
    // A full navigation can be restored from bfcache. Unlock the old form then.
    window.addEventListener?.("pagehide", () => {
      pendingForms.delete(form);
      if (button) {
        button.disabled = false;
        button.textContent = originalButtonText || "Get a Free Quote";
      }
    }, { once: true });
    reportInquirySuccess({ inquiryId: result.inquiry_id, form, pathname: window.location.pathname });
  } catch (error) {
    reportInquiryError(form, errorCode);
    pendingForms.delete(form);
    if (notice) {
      notice.style.color = errorColor;
      notice.textContent = error.message || "Inquiry could not be sent. Please try again.";
    }
    if (button) {
      button.disabled = false;
      button.textContent = originalButtonText || "Get a Free Quote";
    }
  }
};
