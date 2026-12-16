// NEXT_PUBLIC_VERCEL_ENV is set by Vercel for production and preview builds.
// A production build alone is not enough: preview builds also use NODE_ENV=production.
export const isProductionAnalyticsEnvironment = (
  hostname = typeof window === "undefined" ? "" : window.location.hostname,
  deployment = process.env.NEXT_PUBLIC_VERCEL_ENV,
) => deployment === "production"
  && ["uccrafts.com", "www.uccrafts.com"].includes(hostname.toLowerCase());

export const CONSENT_KEY = "uccrafts_analytics_consent";
export const ADS_CONSENT_KEY = "uccrafts_ads_consent";
// Only an explicit selection in the additional choices panel writes this value.
export const LIMITED_ADS = "quote_count_v1";

function choice(memoryKey, storageKey) {
  if (typeof window === "undefined") return null;
  if (window[memoryKey] != null) return window[memoryKey];
  try { return window.localStorage.getItem(storageKey); }
  catch { return null; }
}

const analyticsChoice = () => choice("__uccraftsAnalyticsChoice", CONSENT_KEY);
const adsChoice = () => choice("__uccraftsAdsChoice", ADS_CONSENT_KEY);

export const hasAnalyticsConsent = () => analyticsChoice() === "granted";
export const canSendProductionAnalytics = () =>
  isProductionAnalyticsEnvironment() && hasAnalyticsConsent();

// Advertising is a separate opt-in. Limited measurement never authorizes
// click IDs, campaign storage, Ads cookies, transaction IDs or a retry.
export const hasAdvertisingConsent = () => adsChoice() === "granted";
export const canCountWithoutAdCookies = () =>
  isProductionAnalyticsEnvironment() && adsChoice() === LIMITED_ADS &&
  ["denied", "granted"].includes(analyticsChoice());
