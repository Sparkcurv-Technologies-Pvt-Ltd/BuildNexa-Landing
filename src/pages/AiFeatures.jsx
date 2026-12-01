import PageHero from "../components/PageHero.jsx";
import RelatedPages from "../components/RelatedPages.jsx";
import Cta from "../components/Cta.jsx";
import Contact from "../components/Contact.jsx";
import usePageSeo from "../hooks/usePageSeo.js";
import { pageByPath } from "../seo.js";

// Every claim here is checked against the ERP: the AI assistant (read-only report tools, scoped to
// the signed-in user), invoice reading (pre-fills a service bill, saves nothing) and the portals.
// Keep it that way: add a line only when the product does it.
const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "AI-powered construction ERP",
  provider: { "@type": "Organization", name: "BuildNexa", url: "https://buildnexa.io/" },
  description: "An AI assistant that answers from live project, purchase and finance data, AI invoice reading for service bills, and vendor and client portals.",
  areaServed: "IN",
};

const SECTIONS = [
  {
    id: "assistant",
    eyebrow: "AI assistant",
    title: <>Ask in plain words, <em>get the figures.</em></>,
    points: [
      "Ask about projects, purchases, stock, billing and payables, and the answer comes from your live BuildNexa data.",
      "It sees only what you can see: company and project access are enforced by BuildNexa, not left to the AI.",
      "It only reads. It can't create, change or post anything.",
      "Ask “how do I…” and it walks you through the steps. Your chats are visible to you alone.",
    ],
  },
  {
    id: "invoices",
    eyebrow: "AI invoice reading",
    title: <>Upload the invoice, <em>check the bill.</em></>,
    points: [
      "Upload a vendor's invoice as a PDF or photo and BuildNexa pre-fills the service bill, with warnings where something doesn't match.",
      "When the invoice carries an e-invoice QR code, BuildNexa reads that too.",
      "Nothing is saved until a person reviews it and clicks Create, and the usual quantity checks still apply.",
    ],
  },
  {
    id: "portals",
    eyebrow: "Vendor and client portals",
    title: <>Fewer “where is my payment?” <em>calls.</em></>,
    points: [
      "Vendors see their own purchase orders, bills, balances and payments.",
      "Clients see their own projects' progress, RA bills, payments, changes and handover.",
      "No portal shows your cost, margin, internal remarks or anyone else's records.",
    ],
  },
];

export default function AiFeatures() {
  usePageSeo(pageByPath("/ai-construction-erp"));
  return (
    <>
      <PageHero
        index="AI"
        eyebrow="AI-powered"
        title={<>A construction ERP <em>you can ask.</em></>}
        lead="An AI assistant that answers from your live data, AI invoice reading for service bills, and portals your vendors and clients can check for themselves."
      />

      {SECTIONS.map(({ id, eyebrow, title, points }) => (
        <section className="section" id={id} aria-labelledby={`${id}-title`} key={id}>
          <div className="container">
            <div className="section-head">
              <p className="eyebrow" data-reveal>{eyebrow}</p>
              <h2 id={`${id}-title`} className="section-title" data-split>{title}</h2>
            </div>
            <ul className="ticks" data-reveal>
              {points.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </div>
        </section>
      ))}

      <RelatedPages exclude="/ai-construction-erp" />
      <Cta />
      <Contact />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema).replace(/</g, "\\u003c") }} />
    </>
  );
}
