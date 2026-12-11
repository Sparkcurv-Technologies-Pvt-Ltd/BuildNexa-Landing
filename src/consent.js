// The visitor's cookie choice. index.html reads the same localStorage key before the Google tag
// loads and sets Google Consent Mode defaults from it; this file saves a new choice and applies it
// to the page that is already open. Bump VERSION (here and in index.html) when what we ask about
// changes, so everyone is asked again.
const KEY = "bn_consent";
const VERSION = 1;
const MAX_AGE = 365 * 864e5; // ask again after a year

export const OPEN_EVENT = "bn:cookie-settings";

export function readConsent() {
  try {
    const c = JSON.parse(localStorage.getItem(KEY));
    if (c && c.v === VERSION && Date.now() - Date.parse(c.at) < MAX_AGE) return c;
  } catch {
    // storage blocked or bad JSON: treat as no choice
  }
  return null;
}

// First-party cookies set by Google Ads and by Clarity (and Google Analytics, if a GA tag is ever
// added in Tag Manager). Removed for any category the visitor says no to.
const ADS_COOKIE = /^_gcl_/;
const ANALYTICS_COOKIE = /^(_ga|_gid|_clck|_clsk|CLID$)/;

function dropCookies(pattern) {
  const host = location.hostname;
  const domains = ["", host, `.${host}`, `.${host.replace(/^www\./, "")}`];
  for (const part of document.cookie.split(";")) {
    const name = part.split("=")[0].trim();
    if (!pattern.test(name)) continue;
    for (const d of domains) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d ? `; domain=${d}` : ""}`;
    }
  }
}

export function saveConsent({ analytics, ads }) {
  const choice = { v: VERSION, analytics: !!analytics, ads: !!ads, at: new Date().toISOString() };
  try {
    localStorage.setItem(KEY, JSON.stringify(choice));
  } catch {
    // storage blocked: the choice still applies to this page view
  }

  const state = (on) => (on ? "granted" : "denied");
  if (typeof window.gtag === "function") {
    window.gtag("consent", "update", {
      ad_storage: state(ads),
      ad_user_data: state(ads),
      ad_personalization: state(ads),
      analytics_storage: state(analytics),
    });
    window.gtag("set", "ads_data_redaction", !ads);
  }

  if (window.bnClarityLoaded && typeof window.clarity === "function") {
    window.clarity("consentv2", { ad_Storage: "denied", analytics_Storage: state(analytics) });
  } else if (analytics) {
    window.bnLoadClarity?.(); // defined in index.html; loads only on the live domain
  }

  if (!ads) dropCookies(ADS_COOKIE);
  if (!analytics) dropCookies(ANALYTICS_COOKIE);
  return choice;
}
