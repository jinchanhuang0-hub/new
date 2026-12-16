import {
  canCountWithoutAdCookies, hasAdvertisingConsent, hasAnalyticsConsent, isProductionAnalyticsEnvironment,
} from "./analyticsGate.mjs";

export const ADS_ID = "AW-18191902935";
export const ADS_DESTINATION = ADS_ID + "/UsHfCMCF0bcdENfRyeJD";

const denied = {
  ad_storage: "denied",
  analytics_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
};

// Queue defaults before any Google config. GTM and the direct Ads tag share
// this queue, including when a visitor changes choices during a visit.
export function syncGoogleConsent() {
  if (!isProductionAnalyticsEnvironment()) return;
  const analytics = hasAnalyticsConsent();
  const ads = analytics && hasAdvertisingConsent();
  if (!analytics && !canCountWithoutAdCookies() && !window.gtag) return;

  window.dataLayer ||= [];
  window.gtag ||= function gtag() { window.dataLayer.push(arguments); };
  if (!window.__uccraftsConsentInitialized) {
    window.gtag("consent", "default", { ...denied, wait_for_update: 500 });
    window.gtag("set", "ads_data_redaction", true);
    window.gtag("set", "url_passthrough", false);
    window.gtag("js", new Date());
    window.__uccraftsConsentInitialized = true;
  }
  window.gtag("consent", "update", {
    ...denied,
    analytics_storage: analytics ? "granted" : "denied",
    ad_storage: ads ? "granted" : "denied",
    ad_user_data: ads ? "granted" : "denied",
  });
}

// Only request the Ads library after the server accepted a quote and the
// visitor independently opted into limited measurement. No cookies or IDs
// are used by this path to bridge pages. Return a cleanup for the deadline.
export function sendLimitedQuote(done) {
  if (!canCountWithoutAdCookies() || window.__uccraftsAdsConfigured) {
    done();
    return;
  }
  syncGoogleConsent();
  const script = document.createElement("script");
  const cancel = () => { script.onload = null; script.onerror = null; };
  script.async = true;
  script.referrerPolicy = "no-referrer";
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + ADS_ID;
  script.onerror = () => { cancel(); script.remove(); done(); };
  script.onload = () => {
    cancel();
    if (!canCountWithoutAdCookies() || window.__uccraftsAdsConfigured) {
      done();
      return;
    }
    try {
      // No query, fragment, referring page, incoming form data or ad click ID.
      const page = { page_location: "https://uccrafts.com/", page_referrer: "", page_title: "Quote" };
      window.gtag("config", ADS_ID, {
        ...page,
        groups: "quote_count",
        allow_ad_personalization_signals: false,
        allow_enhanced_conversions: false,
        send_page_view: false,
      });
      window.gtag("event", "conversion", {
        ...page, send_to: ADS_DESTINATION, event_callback: done, event_timeout: 1500,
      });
    } catch { done(); }
  };
  document.head.appendChild(script);
  return cancel;
}
