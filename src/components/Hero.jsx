import LeadForm from "./LeadForm.jsx";

export default function Hero() {
  return (
    <>
      {/* ============ HERO ============ */}
      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="hero__media" aria-hidden="true">
          {/* Clips play in order (js/main.js); reduce-motion and data-saver users see the poster only */}
          <video className="hero__video" data-hero-video muted playsInline preload="none"
                 poster="/assets/img/hero-video-poster.webp" width="1280" height="720"
                 data-clips="/assets/video/hero-1-city.mp4 /assets/video/hero-2-engineers.mp4 /assets/video/hero-3-tower.mp4 /assets/video/hero-4-site.mp4 /assets/video/hero-5-sitelead.mp4 /assets/video/hero-6-solar.mp4" data-clip-seconds="6"></video>
        </div>
        <div className="hero__overlay" aria-hidden="true"></div>
        <div className="slash slash--hero" aria-hidden="true"></div>
        <button className="hero__pause" type="button" data-hero-pause aria-pressed="false" aria-label="Pause background video" hidden></button>

        {/* Only the text fades as the page scrolls. The form stays still: a phone keyboard scrolls the page while someone types. */}
        <div className="container hero__grid">
          <div className="hero__copy hero__content">
            <p className="eyebrow" data-reveal>Construction management software for contractors and solar EPC teams</p>
            <h1 className="hero__title" id="hero-title" data-split>Build with certainty. <em>Bill with proof.</em></h1>
            <p className="hero__lead" data-reveal style={{ "--d": ".3s" }}>
              BuildNexa construction management software unites site progress, procurement, stores, subcontractors, RA billing and accounts in one verifiable record. Every rupee traces back to the document that moved it.
            </p>
          </div>
          <div className="hero__form" id="contact">
            <LeadForm />
          </div>
          <ul className="hero__trust hero__content" data-reveal style={{ "--d": ".45s" }} aria-label="Platform highlights">
            <li>WBS linked DPR</li><li>Indent to payment</li><li>GST and TDS handled</li><li>Tally compatible export</li>
          </ul>
        </div>
      </section>
    </>
  );
}
