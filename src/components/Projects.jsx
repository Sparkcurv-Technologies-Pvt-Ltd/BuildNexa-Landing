import { DecorBeam } from "./Decor.jsx";

const INDUSTRIES = [
  { name: "General contractors", text: "Several sites, one standard of control across the portfolio.",
    icon: <><path d="M3 18h18"/><path d="M5 18v-3a7 7 0 0 1 14 0v3"/><path d="M10 8.3V5h4v3.3"/></> },
  { name: "Real estate developers", text: "Project cost, contractor billing and collections in one view.",
    icon: <><path d="M4 21V5l9-2v18"/><path d="M13 9h7v12"/><path d="M3 21h18"/><path d="M8 8.5h1M8 12.5h1M8 16.5h1M16.5 13h.5M16.5 17h.5"/></> },
  { name: "Infrastructure", text: "Progress, stores and accounts kept in step over long, exacting projects.",
    icon: <><path d="M2 17h20"/><path d="M6 21V6M18 21V6"/><path d="M2 11c2-.5 3.5-2.5 4-5 1.5 5 4 6 6 6s4.5-1 6-6c.5 2.5 2 4.5 4 5"/><path d="M12 12v5"/></> },
  { name: "Solar EPC", text: "Solar EPC project management software with DC and AC capacity, reusable WBS templates and weightage based billing.",
    icon: <><path d="M6 11h12l3 8H3z"/><path d="M12 11v8M4.5 15h15"/><path d="M12 2v2M6.5 4l1.2 1.5M17.5 4l-1.2 1.5"/><path d="M9.5 8a2.5 2.5 0 0 1 5 0"/></> },
  { name: "Engineering firms", text: "Drawings and approvals with owners and dates, and alerts before delay spreads.",
    icon: <><circle cx="12" cy="5" r="2"/><path d="m11 7-6 14M13 7l6 14"/><path d="M6.5 15.5c3.5 2 7.5 2 11 0"/></> },
  { name: "Subcontractors", text: "Work orders, measurement and service bills in one trail, retention visible.",
    icon: <><path d="M9 4h6v3H9z"/><path d="M9 5H5v16h14V5h-4"/><path d="m8.5 14 2.5 2.5 4.5-5"/></> },
  { name: "Industrial projects", text: "Plant, equipment, production and dispatch inside the project record.",
    icon: <><path d="M3 21V11l6 4v-4l6 4V4h5v17z"/><path d="M8 18h1M13 18h1"/></> },
  { name: "Multi company groups", text: "Many companies, one discipline, with roles deciding who sees what.",
    icon: <><path d="M9 3h6v5H9zM2 16h6v5H2zM16 16h6v5h-6z"/><path d="M12 8v4M5 16v-4h14v4"/></> },
];
export default function Projects() {
  return (
    <>
      {/* ============ INDUSTRIES AND PROJECTS ============ */}
      {/* Describes who BuildNexa is for. Add real, client-approved case studies here when available. */}
      <section className="section work" id="work" aria-labelledby="work-title">
        <DecorBeam edge="top" tone="light" />
        <div className="container">
          <div className="section-head section-head--split">
            <div>
              <span className="section-index">08</span>
              <h2 id="work-title" className="section-title" data-split>Our <em>industries</em></h2>
            </div>
            <p className="section-lead" data-reveal>Born in solar EPC delivery. At home wherever work is contracted, measured and billed on progress.</p>
          </div>

          <ul className="industries" data-reveal>
            {INDUSTRIES.map(({ name, text, icon }) => (
              <li className="industry" key={name}>
                <span className="industry__icon" aria-hidden="true"><svg viewBox="0 0 24 24">{icon}</svg></span>
                <h3>{name}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>

          <div className="sub-head">
            <p className="eyebrow" data-reveal>Projects</p>
            <h3 className="sub-title" data-reveal>Built for the work you actually do.</h3>
            <p data-reveal>How different construction businesses put BuildNexa to work — open a card for the modules involved.</p>
          </div>
      
          <div className="work-grid">
            <button className="project" type="button" data-project="0" data-reveal style={{ "--d": "0s" }} aria-haspopup="dialog">
              <div className="project__media"><div className="pv__inner" data-parallax-inner>
                <img src="/assets/img/work-solar.webp" srcSet="/assets/img/work-solar-640.webp 640w, /assets/img/work-solar.webp 1200w" sizes="(max-width: 760px) 100vw, 50vw" width="1200" height="750" loading="lazy" decoding="async" alt="Rows of solar panels installed on a large rooftop"/>
              </div></div>
              <div className="project__info">
                <span className="project__cat">Solar EPC</span>
                <h3>Solar EPC developers</h3>
                <p>Capacity-based WBS templates, DPR by category and RA billing on % complete.</p>
              </div>
            </button>
      
            <button className="project" type="button" data-project="1" data-reveal style={{ "--d": "0.08s" }} aria-haspopup="dialog">
              <div className="project__media"><div className="pv__inner" data-parallax-inner>
                <img src="/assets/img/work-highrise.webp" srcSet="/assets/img/work-highrise-640.webp 640w, /assets/img/work-highrise.webp 1200w" sizes="(max-width: 760px) 100vw, 50vw" width="1200" height="750" loading="lazy" decoding="async" alt="High-rise building under construction beside a tower crane"/>
              </div></div>
              <div className="project__info">
                <span className="project__cat">Construction</span>
                <h3>Building &amp; infrastructure contractors</h3>
                <p>Several projects and companies with procurement, stores and the ledger in one place.</p>
              </div>
            </button>
      
            <button className="project" type="button" data-project="2" data-reveal style={{ "--d": "0s" }} aria-haspopup="dialog">
              <div className="project__media"><div className="pv__inner" data-parallax-inner>
                <img src="/assets/img/work-framing.webp" srcSet="/assets/img/work-framing-640.webp 640w, /assets/img/work-framing.webp 1200w" sizes="(max-width: 760px) 100vw, 50vw" width="1200" height="750" loading="lazy" decoding="async" alt="Worker in a hard hat on the timber frame of a building"/>
              </div></div>
              <div className="project__info">
                <span className="project__cat">Subcontracting</span>
                <h3>Subcontract-heavy delivery</h3>
                <p>Work orders, contractor JMRs and service bills tied to the Construction DPR.</p>
              </div>
            </button>
      
            <button className="project" type="button" data-project="3" data-reveal style={{ "--d": "0.08s" }} aria-haspopup="dialog">
              <div className="project__media"><div className="pv__inner" data-parallax-inner>
                <img src="/assets/img/work-steel.webp" srcSet="/assets/img/work-steel-640.webp 640w, /assets/img/work-steel.webp 1200w" sizes="(max-width: 760px) 100vw, 50vw" width="1200" height="750" loading="lazy" decoding="async" alt="Steel reinforcement bars stacked on warehouse shelving"/>
              </div></div>
              <div className="project__info">
                <span className="project__cat">Production</span>
                <h3>In-house manufacturing</h3>
                <p>Plants &amp; BOM, production runs and dispatches that land stock back on site.</p>
              </div>
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
