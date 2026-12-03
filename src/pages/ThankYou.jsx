import { useEffect } from "react";
import ConstructionScene from "../components/ConstructionScene.jsx";
import { DecorSkyline } from "../components/Decor.jsx";
import usePageSeo from "../hooks/usePageSeo.js";
import { pageByPath } from "../seo.js";

// Shown right after the contact form is sent (src/effects/main.js). Marketing's Google Ads
// "Submit lead form" conversion is fired here, once. The form sets the bn_lead_sent flag; this page
// reads and clears it, so a reload, a bookmark or a direct visit to /thank-you is not counted.
// The page is noindex (scripts/prerender.js) and left out of public/sitemap.xml.
const CONVERSION = { send_to: "AW-18588245083/FQ80CI267MMdENu4yJ9F", value: 1.0, currency: "INR" };

export default function ThankYou() {
  const { title, description } = pageByPath("/thank-you");
  usePageSeo({ title, description });

  useEffect(() => {
    let justSent = false;
    try {
      justSent = sessionStorage.getItem("bn_lead_sent") === "1";
      sessionStorage.removeItem("bn_lead_sent");
    } catch { /* storage blocked: nothing to count */ }
    if (justSent && typeof window.gtag === "function") window.gtag("event", "conversion", CONVERSION);
  }, []);

  return (
    <section id="top" className="section page-hero" aria-labelledby="thanks-title">
      <DecorSkyline edge="bottom" />
      <div className="container thanks">
        <div>
          <div className="section-head">
            <h1 id="thanks-title" className="section-title" data-split>Thank you. <em>We'll be in touch.</em> <span className="emoji" aria-hidden="true">🚀</span></h1>
            <span className="divider" aria-hidden="true"></span>
            <p className="section-lead" data-reveal>Your message is with the BuildNexa team. We'll contact you by the method you chose on the form.</p>
          </div>
          <p className="section-lead" data-reveal>Need to add something? Write to <a href="mailto:hello@buildnexa.io">hello@buildnexa.io</a>.</p>
          <p className="thanks__actions" data-reveal><a href="/" className="btn btn--primary"><span>Back to the home page</span><svg className="btn__icon" aria-hidden="true"><use href="#i-arrow"/></svg></a></p>
        </div>

        <div className="thanks__scene" aria-hidden="true"><ConstructionScene /></div>

        <ul className="ticks" data-reveal>
          <li><a href="/ai-construction-erp">AI-powered features</a></li>
          <li><a href="/daily-progress-reporting">Daily Progress Reporting & WBS</a></li>
          <li><a href="/procurement">Procurement</a></li>
          <li><a href="/ra-billing">RA Billing</a></li>
          <li><a href="/solar-epc">Solar EPC</a></li>
          <li><a href="/tally-integration">Tally Integration</a></li>
        </ul>
      </div>
    </section>
  );
}
