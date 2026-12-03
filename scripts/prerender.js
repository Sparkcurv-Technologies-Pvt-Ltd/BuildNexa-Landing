// Runs after `vite build` and `vite build --ssr`: writes each route into its own
// dist/<path>/index.html (dist/index.html for "/"), so every page is a real, separately
// crawlable URL. Each route keeps the same build-hashed JS/CSS and the same Open Graph /
// JSON-LD block from the index.html Vite just built — only <title>, the description, and
// the canonical/og:url change per route, via tag-shaped (not content-shaped) regexes so
// this keeps working if the homepage copy changes later.
import { readFile, writeFile, mkdir, rm } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname } from "node:path";
import { PAGES } from "../src/seo.js";

const { render } = await import("../dist-ssr/entry-server.js");
const templateUrl = new URL("../dist/index.html", import.meta.url);
const template = await readFile(templateUrl, "utf8");

const marker = '<div id="root"></div>';
if (!template.includes(marker)) throw new Error(`prerender: ${marker} not found in dist/index.html`);

function withHead(html, { title, description, url }) {
  return html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`)
    .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${description}" />`)
    .replace(/<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}" />`)
    .replace(/<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${title}" />`)
    .replace(/<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${description}" />`)
    .replace(/<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${url}" />`)
    .replace(/<meta name="twitter:title"[^>]*>/, `<meta name="twitter:title" content="${title}" />`)
    .replace(/<meta name="twitter:description"[^>]*>/, `<meta name="twitter:description" content="${description}" />`);
}

// Only the home page has the hero video, so only it preloads the poster.
const posterPreload = /\s*<link rel="preload" as="image" href="\/assets\/img\/hero-video-poster\.webp" \/>/;

function breadcrumbs(page) {
  const crumbs = [["BuildNexa", "https://buildnexa.io/"], [page.name, `https://buildnexa.io${page.path}`]];
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })),
  };
  return `<script type="application/ld+json">${JSON.stringify(schema)}</script>`;
}

for (const page of PAGES) {
  const body = render(page.path);
  let html = withHead(template, { title: page.title, description: page.description, url: `https://buildnexa.io${page.path}` })
    .replace(marker, `<div id="root">${body}</div>`);
  if (page.path !== "/") html = html.replace(posterPreload, "");
  if (page.noindex) {
    // Not a page to find in search: no canonical, no breadcrumbs.
    html = html.replace(/<meta name="robots"[^>]*>/, `<meta name="robots" content="noindex" />`).replace(/\s*<link rel="canonical"[^>]*>/, "");
  } else if (page.path !== "/") {
    html = html.replace("</head>", `${breadcrumbs(page)}\n</head>`);
  }
  const outUrl = page.path === "/" ? templateUrl : new URL(`../dist${page.path}/index.html`, import.meta.url);
  await mkdir(dirname(fileURLToPath(outUrl)), { recursive: true });
  await writeFile(outUrl, html);
  console.log(`prerender: wrote ${page.path === "/" ? "/" : page.path + "/"}`);
}

// dist/404.html: the web server sends it, with status 404, for any path that is not a page.
const notFound = template
  .replace(posterPreload, "")
  .replace(/<title>[\s\S]*?<\/title>/, "<title>Page not found | BuildNexa</title>")
  .replace(/<meta name="robots"[^>]*>/, `<meta name="robots" content="noindex" />`)
  .replace(/\s*<link rel="canonical"[^>]*>/, "")
  .replace(marker, `<div id="root">${render("/404")}</div>`);
await writeFile(new URL("../dist/404.html", import.meta.url), notFound);
console.log("prerender: wrote 404.html");

await rm(new URL("../dist-ssr", import.meta.url), { recursive: true, force: true });
