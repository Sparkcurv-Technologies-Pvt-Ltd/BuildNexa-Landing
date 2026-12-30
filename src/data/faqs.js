// One list feeds the homepage accordion (src/components/Faq.jsx picks seven), the FAQ blocks on the
// topic pages (src/pages/) and their FAQPage JSON-LD, so every answer is defined once.
export const FAQS = [
  { id: "what-is-buildnexa", q: "What is BuildNexa?", a: "Construction management software and a construction ERP for contractors and solar EPC companies, covering DPR, procurement, stores, subcontractors, RA billing and the general ledger in one web application." },
  { id: "excel-import", q: "Can we import our Excel DPR trackers?", a: "Yes. Workbook Import previews WBS items, quantities and dates row by row before creating anything." },
  { id: "dpr-sync", q: "How does progress reach the DPR?", a: "PO, GRN and work order lines carry WBS items, so transactions update Materials and Construction DPR without retyping." },
  { id: "tally", q: "Does BuildNexa work with Tally?", a: "Yes. Period vouchers export as Tally compatible XML for your statutory auditor." },
  { id: "gst-tds", q: "Does it handle GST, TDS and retention?", a: "Yes. GST tax codes, TDS for 194C, 194I, 194J and 194Q, and per client retention and TDS defaults on RA bills." },
  { id: "ra-bill-calc", q: "How are client RA bills calculated?", a: "At project level: contract value × cumulative % complete, less what has already been billed. Retention and TDS defaults come from the client master, so nobody re-types them." },
  { id: "cancel-mistake", q: "What if a posting is wrong?", a: "Cancel it. BuildNexa checks downstream links, posts a reversal, reverses stock and recalculates the DPR. History is never quietly edited." },
  { id: "roles", q: "Who can see what?", a: "Each user has one organisation role — Org admin, Portfolio lead, Accounts, Procurement, Stores, HR or Member — plus project roles such as Project manager, Engineering, Procurement, Site or Viewer." },
  { id: "mobile", q: "Can site teams use a phone?", a: "Yes. BuildNexa runs in the browser with a mobile layout. No separate application to install." },
  { id: "solar-only", q: "Is it only for solar projects?", a: "No. BuildNexa started with solar EPC delivery, and the same WBS, procurement, inventory and finance modules run building, infrastructure and other construction projects." },
];

export function faqsByIds(ids) {
  return ids.map((id) => FAQS.find((f) => f.id === id)).filter(Boolean);
}

export function faqSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
}
