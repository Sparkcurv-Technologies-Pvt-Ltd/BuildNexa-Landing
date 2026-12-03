// Runs after `vite build` and `vite build --ssr`: writes each route into its own
// dist/<path>/index.html (dist/index.html for "/"), so every page is a real, separately
// crawlable URL. Each route keeps the same build-hashed JS/CSS and the same Open Graph /
// JSON-LD block from the index.html Vite just built — only <title>, the description, and
// the canonical/og:url change per route, via tag-shaped (not content-shaped) regexes so
// this keeps working if the homepage copy changes later.
import { readFile, writeFile, mkdir, rm } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname } from "node:path";

// PAGES (src/seo.js) and the blog posts come from the server bundle, not from a direct import:
// posts are read with Vite's import.meta.glob, which plain Node cannot run.
const { render, pages: PAGES, posts } = await import("../dist-ssr/entry-server.js");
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

const SITE = "https://buildnexa.io";
const abs = (url) => (/^https?:/.test(url) ? url : `${SITE}${url.startsWith("/") ? "" : "/"}${url}`);
const xml = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const attr = (s) => xml(s);

// Only the home page has the hero video, so only it preloads the poster.
const posterPreload = /\s*<link rel="preload" as="image" href="\/assets\/img\/hero-video-poster\.webp" \/>/;

function breadcrumbs(page) {
  const crumbs = [["BuildNexa", `${SITE}/`]];
  if (page.post) crumbs.push(["Blog", `${SITE}/blog`]);
  crumbs.push([page.name, `${SITE}${page.path}`]);
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })),
  };
  return `<script type="application/ld+json">${JSON.stringify(schema)}</script>`;
}

// A blog post: article metadata for social previews, and BlogPosting structured data for search.
function articleHead(page) {
  const post = page.post;
  const url = `${SITE}${page.path}`;
  const image = post.image ? abs(post.image) : `${SITE}/assets/og-image.png`;
  // No author, or "BuildNexa" / "BuildNexa Team", means the company; any other name is a person.
  const byline = post.author && !/^buildnexa( team)?$/i.test(post.author)
    ? { "@type": "Person", name: post.author }
    : { "@type": "Organization", "@id": `${SITE}/#organization`, name: "BuildNexa" };
  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    headline: post.title.slice(0, 110),
    description: post.description,
    image: [image],
    datePublished: post.date,
    dateModified: post.updated || post.date,
    author: byline,
    publisher: { "@type": "Organization", "@id": `${SITE}/#organization`, name: "BuildNexa" },
    inLanguage: "en-IN",
    ...(post.tags.length ? { keywords: post.tags.join(", ") } : {}),
  };
  const tags = [
    `<meta property="article:published_time" content="${post.date}" />`,
    `<meta property="article:modified_time" content="${post.updated || post.date}" />`,
    ...post.tags.map((t) => `<meta property="article:tag" content="${attr(t)}" />`),
  ].join("\n  ");
  return { schema: `<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, "\x5Cu003c")}</script>`, tags, image };
}

const feedLink = `<link rel="alternate" type="application/rss+xml" title="BuildNexa blog" href="/blog/rss.xml" />`;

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
  if (page.path === "/blog" || page.post) {
    html = html.replace("</head>", `${feedLink}\n</head>`);
  }
  if (page.post) {
    const { schema, tags, image } = articleHead(page);
    html = html
      .replace('<meta property="og:type" content="website" />', `<meta property="og:type" content="article" />\n  ${tags}`)
      .replace(/<meta property="og:image" [^>]*>/, `<meta property="og:image" content="${attr(image)}" />`)
      .replace(/<meta name="twitter:image" [^>]*>/, `<meta name="twitter:image" content="${attr(image)}" />`)
      .replace("</head>", `${schema}\n</head>`);
    if (page.post.image) {
      // A post's own cover is not the 1200x630 site card, so drop those two size hints and use its alt text.
      html = html
        .replace(/\s*<meta property="og:image:width"[^>]*>/, "")
        .replace(/\s*<meta property="og:image:height"[^>]*>/, "")
        .replace(/<meta property="og:image:alt" [^>]*>/, `<meta property="og:image:alt" content="${attr(page.post.imageAlt)}" />`);
    }
  }
  const outUrl = page.path === "/" ? templateUrl : new URL(`../dist${page.path}/index.html`, import.meta.url);
  await mkdir(dirname(fileURLToPath(outUrl)), { recursive: true });
  await writeFile(outUrl, html);
  console.log(`prerender: wrote ${page.path === "/" ? "/" : page.path + "/"}`);
}

// Blog: add the posts to dist/sitemap.xml (the static pages are listed by hand in public/sitemap.xml)
// and write the RSS feed. Both only happen when there is a published post.
if (posts.length) {
  const sitemapUrl = new URL("../dist/sitemap.xml", import.meta.url);
  let sitemap = await readFile(sitemapUrl, "utf8");
  const entry = (path, lastmod, changefreq, priority) =>
    sitemap.includes(`<loc>${SITE}${path}</loc>`)
      ? ""
      : `  <url><loc>${SITE}${path}</loc><lastmod>${lastmod}</lastmod><changefreq>${changefreq}</changefreq><priority>${priority}</priority></url>\n`;
  const newest = posts.reduce((d, p) => ((p.updated || p.date) > d ? p.updated || p.date : d), "");
  const lines = entry("/blog", newest, "weekly", "0.7") + posts.map((p) => entry(p.path, p.updated || p.date, "monthly", "0.6")).join("");
  sitemap = sitemap.replace("</urlset>", `${lines}</urlset>`);
  await writeFile(sitemapUrl, sitemap);

  const rfc822 = (iso) => new Date(`${iso}T00:00:00Z`).toUTCString();
  const items = posts
    .map((p) => `    <item>
      <title>${xml(p.title)}</title>
      <link>${SITE}${p.path}</link>
      <guid isPermaLink="true">${SITE}${p.path}</guid>
      <pubDate>${rfc822(p.date)}</pubDate>
      <description>${xml(p.description)}</description>
    </item>`)
    .join("\n");
  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>BuildNexa blog</title>
    <link>${SITE}/blog</link>
    <atom:link href="${SITE}/blog/rss.xml" rel="self" type="application/rss+xml" />
    <description>Guides on construction and solar EPC software from BuildNexa.</description>
    <language>en-IN</language>
    <lastBuildDate>${rfc822(newest)}</lastBuildDate>
${items}
  </channel>
</rss>
`;
  await writeFile(new URL("../dist/blog/rss.xml", import.meta.url), feed);
  console.log(`prerender: added ${posts.length} post(s) to the sitemap and wrote blog/rss.xml`);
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
