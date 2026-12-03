import { posts } from "./blog/posts.js";

// Single source of truth for per-route <title>/description, used by scripts/prerender.js
// (writes them into each route's dist/<path>/index.html) and by src/hooks/usePageSeo.js
// (keeps them correct if a visitor navigates client-side, e.g. via the back/forward cache).
const STATIC_PAGES = [
  {
    path: "/",
    name: "BuildNexa",
    title: "BuildNexa — Construction ERP for Projects, Procurement & Finance",
    description: "Construction and solar EPC ERP: WBS and daily progress, procurement, inventory, RA billing, finance and Tally-compatible export on one ledger.",
  },
  {
    path: "/daily-progress-reporting",
    name: "Daily Progress Reporting",
    title: "Daily Progress Reporting (DPR) & WBS Software | BuildNexa",
    description: "Engineering, Materials and Construction DPR on one WBS. Purchase orders, GRNs and billed subcontract work update progress without re-typing.",
  },
  {
    path: "/procurement",
    name: "Procurement",
    title: "Construction Procurement Software — Indent to Payment | BuildNexa",
    description: "Procurement from indent to payment and subcontracts from service requisition to service bill, every line tied to the WBS and one ledger.",
  },
  {
    path: "/ra-billing",
    name: "RA Billing",
    title: "RA Billing Software for Contractors | BuildNexa",
    description: "RA bills from contract value × cumulative % complete, less what was already billed. Retention and TDS defaults come from the client master.",
  },
  {
    path: "/solar-epc",
    name: "Solar EPC",
    title: "Solar EPC Project Management Software | BuildNexa",
    description: "Solar EPC project software: DC/AC capacity, reusable WBS templates, and weighted engineering, procurement and construction progress.",
  },
  {
    path: "/tally-integration",
    name: "Tally Integration",
    title: "Tally-Integrated Construction ERP | BuildNexa",
    description: "Export the period's vouchers as Tally-compatible XML, with GST tax codes and a TDS register for sections 194C, 194I, 194J and 194Q.",
  },
  {
    path: "/ai-construction-erp",
    name: "AI-Powered Features",
    title: "AI-Powered Construction ERP | BuildNexa",
    description: "An AI assistant that answers from your live project data, AI invoice reading for service bills, and vendor and client portals.",
  },
  {
    path: "/privacy-policy",
    name: "Privacy Policy",
    title: "Privacy Policy | BuildNexa",
    description: "What buildnexa.io collects through its contact form, Google advertising tag and embedded services, why, and how to have it deleted.",
  },
  {
    // Opens after the contact form is sent. noindex: kept out of search results and the sitemap.
    path: "/thank-you",
    name: "Thank you",
    title: "Thank you | BuildNexa",
    description: "Your message has been sent to the BuildNexa team.",
    noindex: true,
  },
];

// The blog (src/blog, content/blog) appears only once at least one post is published.
const BLOG_PAGES = posts.length
  ? [
      {
        path: "/blog",
        name: "Blog",
        title: "BuildNexa Blog — Construction ERP, Progress Reporting, Procurement and Billing",
        description: "Guides from BuildNexa on construction and solar EPC software: daily progress reporting, procurement, RA billing, Tally and project finance.",
      },
      ...posts.map((post) => ({
        path: post.path,
        name: post.title,
        title: post.seoTitle || `${post.title} | BuildNexa`,
        description: post.description,
        post,
      })),
    ]
  : [];

export const PAGES = [...STATIC_PAGES, ...BLOG_PAGES];

export function pageByPath(path) {
  return PAGES.find((p) => p.path === path) ?? PAGES[0];
}
