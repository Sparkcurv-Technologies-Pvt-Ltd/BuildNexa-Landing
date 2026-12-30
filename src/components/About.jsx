import { DecorGears } from "./Decor.jsx";
export default function About() {
  return (
    <>
      {/* ============ ABOUT ============ */}
      <section className="section about" id="about" aria-labelledby="about-title">
        <DecorGears side="right" tone="light" />
        <div className="container">
          <div className="about__grid">
            <figure className="about__media" data-reveal>
              <img src="/assets/img/about-frame.webp" srcSet="/assets/img/about-frame-640.webp 640w, /assets/img/about-frame.webp 1200w" sizes="(max-width: 900px) 100vw, 50vw" width="1200" height="1000" decoding="async" fetchPriority="low"
                   alt="Steel frame of a multi-storey building rising beside two tower cranes"/>
            </figure>
            <div className="about__copy">
              <span className="section-index">01</span>
              <p className="eyebrow eyebrow--dark" data-reveal>About BuildNexa</p>
              <h2 id="about-title" className="section-title" data-split>Construction management software <em>by BuildNexa</em></h2>
              <span className="divider" aria-hidden="true"></span>
              <p className="about__lead" data-reveal>Projects seldom lose money in one dramatic moment. They lose it in small gaps between site, stores and accounts. BuildNexa, a construction ERP built for Indian contracting, closes those gaps at the source. Indent, GRN, JMR, RA bill and ledger speak to one another, so progress, material and money remain one truth.</p>
              <a href="#services" className="btn btn--primary" data-reveal style={{ "--d": ".14s" }}><span>See what it covers</span><svg className="btn__icon" aria-hidden="true"><use href="#i-arrow"/></svg></a>
            </div>
          </div>
      
          <div className="about__cols">
            <div className="about__col" data-reveal>
              <h3>One record per project</h3>
              <p>Every PO, GRN, service bill, RA bill and journal carries its project.</p>
            </div>
            <div className="about__col" data-reveal style={{ "--d": ".1s" }}>
              <h3>Progress without retyping</h3>
              <p>WBS linked documents update the daily progress report themselves.</p>
            </div>
            <div className="about__col" data-reveal style={{ "--d": ".2s" }}>
              <h3>Books under watch</h3>
              <p>Closed periods stay closed, corrections reverse cleanly, and nine checks run every night.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
