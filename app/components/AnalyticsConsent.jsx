"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { updateCoinInquirySource } from "../lib/coinInquirySource.mjs";
import { clearPendingInquiryAds, retryPendingInquiryAds } from "../lib/inquiryClient.mjs";
import { isProductionAnalyticsEnvironment, hasAdvertisingConsent, hasAnalyticsConsent } from "../lib/analyticsGate.mjs";

const CONSENT_KEY = "uccrafts_analytics_consent";
const ADS_CONSENT_KEY = "uccrafts_ads_consent";
const CONSENT_EVENT = "uccrafts:analytics-consent-changed";
const GTM_IDS = ["GTM-PVLJT85N"];

const consentValues = {
  granted: {
    ad_storage: "denied",
    analytics_storage: "granted",
    ad_user_data: "denied",
    ad_personalization: "denied",
  },
  denied: {
    ad_storage: "denied",
    analytics_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  },
};

const ensureDataLayer = () => {
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function gtag() {
    window.dataLayer.push(arguments);
  };
};

const loadGoogleTagManager = () => {
  if (!isProductionAnalyticsEnvironment() || !hasAnalyticsConsent()) return;

  ensureDataLayer();
  const states = window.__uccraftsGtmState || {};
  if (!window.__uccraftsGtmState) {
    window.gtag("consent", "default", {
      ...consentValues.denied,
      wait_for_update: 500,
    });
    window.gtag("js", new Date());
  }
  window.gtag("consent", "update", {
    ...consentValues.granted,
    ad_storage: hasAdvertisingConsent() ? "granted" : "denied",
    ad_user_data: hasAdvertisingConsent() ? "granted" : "denied",
  });
  if (hasAdvertisingConsent() && !window.__uccraftsAdsConfigured) {
    const adsScript = document.createElement("script");
    adsScript.async = true;
    adsScript.src = "https://www.googletagmanager.com/gtag/js?id=AW-18191902935";
    adsScript.dataset.uccraftsAdsTag = "true";
    // Register the destination before loading. A pending receipt is only
    // consumed on a matching confirmation page after the script loads.
    if (!window.__uccraftsAdsCommandQueued) {
      window.gtag("config", "AW-18191902935");
      window.__uccraftsAdsCommandQueued = true;
    }
    window.__uccraftsAdsConfigured = true;
    adsScript.onload = retryPendingInquiryAds;
    adsScript.onerror = () => {
      adsScript.remove();
      window.__uccraftsAdsConfigured = false;
    };
    document.head.appendChild(adsScript);
  }
  window.__uccraftsGtmState = states;

  GTM_IDS.forEach((id) => {
    if (states[id]) return;
    window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });

    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtm.js?id=${id}`;
    script.dataset.uccraftsGtm = id;
    states[id] = "loading";
    script.onload = () => { states[id] = "loaded"; };
    script.onerror = () => {
      script.remove();
      delete states[id];
    };
    document.head.appendChild(script);
  });
};

const removeAnalyticsCookies = (adsOnly = false) => {
  document.cookie.split(";").forEach((cookie) => {
    const name = cookie.split("=")[0]?.trim();
    if (!name || !(adsOnly ? /^_gcl_/ : /^_(?:ga(?:_|$)|gcl_)/).test(name)) return;

    const hostParts = window.location.hostname.split(".");
    const domains = [window.location.hostname];
    if (hostParts.length > 1) domains.push(`.${hostParts.slice(-2).join(".")}`);

    document.cookie = `${name}=; Max-Age=0; path=/; SameSite=Lax`;
    domains.forEach((domain) => {
      document.cookie = `${name}=; Max-Age=0; path=/; domain=${domain}; SameSite=Lax`;
    });
  });
};

// Keep the preference and tracking logic identical on every screen.
function CookieNotice({ pathname }) {
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    if (pathname !== "/custom-challenge-coins" && pathname !== "/custom-medals") {
      setCompact(false);
      return;
    }
    const phone = window.matchMedia("(max-width: 767px)");
    const update = () => setCompact(phone.matches);
    update();
    phone.addEventListener("change", update);
    return () => phone.removeEventListener("change", update);
  }, [pathname]);

  if (compact) {
    return (
      <p>
        Google Analytics (including Signals) measures visits. If you also allow Ads, we can match inquiries to ads
        and include click IDs in our team’s email. You can request a quote either way. <a href="/privacy-policy">Privacy Policy</a>
      </p>
    );
  }
  return (
    <p>
      We use necessary storage to keep this website working. Optional Google Analytics, including Google Signals,
      helps us understand traffic. Optional Google Ads measurement connects successful inquiries to ads.
      If you allow both, we can include campaign details and click identifiers in the inquiry email our team receives.
      We do not send your inquiry text or artwork to Google Ads.
      You can reject optional tracking without affecting inquiry forms. Read our <a href="/privacy-policy">Privacy Policy</a>.
    </p>
  );
}

export default function AnalyticsConsent() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const syncEntry = (event) => {
      if (!hasAnalyticsConsent() || !hasAdvertisingConsent()) clearPendingInquiryAds();
      updateCoinInquirySource(event);
    };
    syncEntry();
    window.addEventListener("pageshow", syncEntry);
    window.addEventListener("popstate", syncEntry);
    return () => {
      window.removeEventListener("pageshow", syncEntry);
      window.removeEventListener("popstate", syncEntry);
    };
  }, [pathname]);

  useEffect(() => {
    try { window.__uccraftsAdsChoice = window.localStorage.getItem(ADS_CONSENT_KEY); } catch {}
    let savedChoice;
    try { savedChoice = window.localStorage.getItem(CONSENT_KEY); } catch { savedChoice = null; }
    if (!window.__uccraftsAnalyticsChoice) window.__uccraftsAnalyticsChoice = savedChoice;
    savedChoice = window.__uccraftsAnalyticsChoice;
    if (savedChoice === "granted" || savedChoice === "denied") {
      if (savedChoice === "granted") loadGoogleTagManager();
    } else {
      setIsOpen(true);
    }
    // Existing Analytics permission never implies advertising permission.
    try {
      if (!window.localStorage.getItem(ADS_CONSENT_KEY)) setIsOpen(true);
    } catch { /* The next explicit choice is kept for this page only. */ }

    const handleMapClick = (event) => {
      const mapButton = event.target.closest?.("[data-load-google-map]");
      if (!mapButton) return;

      const mapFrame = mapButton.closest("[data-google-map]");
      const mapSrc = mapFrame?.dataset.mapSrc;
      if (!mapFrame || !mapSrc) return;

      const iframe = document.createElement("iframe");
      iframe.title = "Unique Pin map";
      iframe.loading = "lazy";
      iframe.referrerPolicy = "no-referrer";
      iframe.src = mapSrc;
      mapFrame.replaceChildren(iframe);
      mapFrame.classList.add("map-frame-loaded");
    };

    document.addEventListener("click", handleMapClick);
    const handleStorage = (event) => {
      if (event.key !== CONSENT_KEY && event.key !== ADS_CONSENT_KEY && event.key !== null) return;
      if (event.key === null || event.key === ADS_CONSENT_KEY) window.__uccraftsAdsChoice = event.newValue;
      if (event.key === null || event.key === CONSENT_KEY) window.__uccraftsAnalyticsChoice = event.newValue;
      if (!hasAnalyticsConsent() || !hasAdvertisingConsent()) {
        clearPendingInquiryAds();
        updateCoinInquirySource();
        removeAnalyticsCookies(hasAnalyticsConsent());
      }
      // A newly granted permission must not implicitly revive an earlier receipt.
      window.location.reload();
    };
    const resumeTags = () => {
      if (hasAnalyticsConsent() && ((!window.__uccraftsAdsConfigured && hasAdvertisingConsent())
        || !window.__uccraftsGtmState?.[GTM_IDS[0]])) loadGoogleTagManager();
    };
    window.addEventListener("online", resumeTags);
    window.addEventListener("storage", handleStorage);
    return () => {
      document.removeEventListener("click", handleMapClick);
      window.removeEventListener("online", resumeTags);
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  const saveChoice = (nextChoice, adsChoice = "denied") => {
    const withdrawing = window.__uccraftsAdsChoice === "granted" && adsChoice !== "granted";
    window.__uccraftsAdsChoice = adsChoice;
    try { window.localStorage.setItem(ADS_CONSENT_KEY, adsChoice); } catch {}
    window.__uccraftsAnalyticsChoice = nextChoice;
    try { window.localStorage.setItem(CONSENT_KEY, nextChoice); } catch { /* Consent lasts for this page only. */ }

    if (nextChoice !== "granted" || adsChoice !== "granted") clearPendingInquiryAds();
    updateCoinInquirySource();
    if (nextChoice === "granted") {
      loadGoogleTagManager();
    } else {
      if (window.gtag) window.gtag("consent", "update", consentValues.denied);
      removeAnalyticsCookies();
    }

    window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: { choice: nextChoice } }));
    setIsOpen(false);
    if (withdrawing) { removeAnalyticsCookies(true); window.location.reload(); }
  };

  return (
    <>
      {!isOpen && <button type="button" className="privacy-settings-button" onClick={() => setIsOpen(true)}>Cookie settings</button>}
      {isOpen && (
        <div className="privacy-consent" role="dialog" aria-labelledby="privacy-consent-title">
          <div className="privacy-consent-copy">
            <strong id="privacy-consent-title">We use cookies</strong>
            <CookieNotice pathname={pathname} />
          </div>
          <div className="privacy-consent-actions">
            <button className="privacy-consent-reject" type="button" onClick={() => saveChoice("denied")}>
              Reject optional
            </button>
            <button className="privacy-consent-accept" type="button" onClick={() => saveChoice("granted")}>
              Analytics only
            </button>
            <button className="privacy-consent-accept" type="button" onClick={() => saveChoice("granted", "granted")}>
              Accept Analytics &amp; Ads
            </button>
          </div>
          <button
            className="privacy-consent-dismiss"
            type="button"
            aria-label="Reject optional tracking and close"
            onClick={() => saveChoice("denied")}
          >
            &times;
          </button>
        </div>
      )}
    </>
  );
}
