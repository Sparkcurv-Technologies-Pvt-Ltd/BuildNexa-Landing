import { useEffect, useRef, useState } from "react";
import { OPEN_EVENT, readConsent, saveConsent } from "../consent.js";

// Cookie banner. Shown on the first visit (and again after a year); "Cookie settings" in the footer
// opens it later. It renders nothing on the server and on the first client render, because the
// choice lives in the visitor's browser, so the prerendered HTML and hydration stay identical.
export default function CookieConsent() {
  const [mode, setMode] = useState(null); // null (hidden) | "banner" | "settings"
  const [analytics, setAnalytics] = useState(false);
  const [ads, setAds] = useState(false);
  const box = useRef(null);

  useEffect(() => {
    if (!readConsent()) setMode("banner");
    const open = () => {
      const c = readConsent();
      setAnalytics(!!c?.analytics);
      setAds(!!c?.ads);
      setMode("settings");
    };
    window.addEventListener(OPEN_EVENT, open);
    return () => window.removeEventListener(OPEN_EVENT, open);
  }, []);

  useEffect(() => {
    if (mode === "settings") box.current?.focus();
  }, [mode]);

  if (!mode) return null;

  const choose = (choice) => {
    saveConsent(choice);
    setMode(null);
  };

  return (
    <section className="cookie" role="region" aria-labelledby="cookie-title" ref={box} tabIndex={-1}>
      <h2 id="cookie-title" className="cookie__title">Cookies on this website</h2>
      <p className="cookie__text">
        With your permission we use cookies to see how visitors use this website (Microsoft Clarity) and to
        measure our advertising (Google Ads). Nothing is stored until you choose. <a href="/privacy-policy">Privacy Policy</a>
      </p>

      {mode === "settings" && (
        <fieldset className="cookie__options">
          <legend className="sr-only">Choose which cookies to allow</legend>
          <label className="cookie__opt">
            <input type="checkbox" checked disabled />
            <span><b>Necessary</b>Remembers this choice. Always on.</span>
          </label>
          <label className="cookie__opt">
            <input type="checkbox" checked={analytics} onChange={(e) => setAnalytics(e.target.checked)} />
            <span><b>Analytics</b>Microsoft Clarity: heatmaps and replays of visits. What you type into forms is hidden.</span>
          </label>
          <label className="cookie__opt">
            <input type="checkbox" checked={ads} onChange={(e) => setAds(e.target.checked)} />
            <span><b>Advertising</b>Google Ads: counts enquiries that come from our ads and shows our ads to past visitors.</span>
          </label>
        </fieldset>
      )}

      <div className="cookie__actions">
        {mode === "settings" ? (
          <button type="button" className="cookie__link" onClick={() => choose({ analytics, ads })}>Save my choices</button>
        ) : (
          <button type="button" className="cookie__link" onClick={() => setMode("settings")}>Choose</button>
        )}
        <button type="button" className="btn btn--sm btn--ghost" onClick={() => choose({ analytics: false, ads: false })}><span>Reject all</span></button>
        <button type="button" className="btn btn--sm btn--ghost" onClick={() => choose({ analytics: true, ads: true })}><span>Accept all</span></button>
      </div>
    </section>
  );
}
