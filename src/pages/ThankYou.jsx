import { useEffect } from "react";
import { DecorCrane, DecorFlow, DecorNetwork } from "../components/Decor.jsx";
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
    <section id="top" className="section page-hero thanks-hero" aria-labelledby="thanks-title">
      <DecorCrane side="left" />
      <DecorNetwork side="right" />
      <DecorFlow />
      <div className="container thanks">
        <h1 id="thanks-title" className="section-title">Thanks.</h1>
        <p className="thanks__actions"><a href="/" className="btn btn--primary"><span>Back to the home page</span><svg className="btn__icon" aria-hidden="true"><use href="#i-arrow"/></svg></a></p>
      </div>
    </section>
  );
}
