// Blog posts live in content/blog/<slug>.md (see README, "Blog"). Vite bundles them at build time, so
// the same list feeds the browser, the dev server and scripts/prerender.js. Nothing is public until at
// least one post is published: no /blog page, no sitemap entry, no footer link.
import { parseFrontmatter, renderMarkdown } from "./markdown.js";

const files = import.meta.glob("../../content/blog/*.md", { query: "?raw", import: "default", eager: true });

const DATE = /^\d{4}-\d{2}-\d{2}$/;
const isDate = (s) => DATE.test(s) && !Number.isNaN(Date.parse(s));

function load([file, raw]) {
  const slug = file.split("/").pop().replace(/\.md$/, "");
  const fail = (msg) => { throw new Error(`content/blog/${slug}.md: ${msg}`); };
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) fail("the file name becomes the web address, so use lowercase letters, numbers and hyphens only");

  const { data, body } = parseFrontmatter(raw);
  for (const key of ["title", "description", "date"]) if (!data[key]) fail(`missing "${key}:" at the top of the file`);
  if (!isDate(data.date)) fail(`"date:" must look like 2026-12-31, not "${data.date}"`);
  if (data.updated && !isDate(data.updated)) fail(`"updated:" must look like 2026-12-31, not "${data.updated}"`);
  if (data.image && !data.imageAlt) fail('an "image:" needs an "imageAlt:" describing it');

  const { html, headings, words } = renderMarkdown(body);
  return {
    slug,
    path: `/blog/${slug}`,
    title: data.title,
    seoTitle: data.seoTitle || "",
    description: data.description,
    date: data.date,
    updated: data.updated || "",
    author: data.author || "",
    tags: (data.tags || "").split(",").map((t) => t.trim()).filter(Boolean),
    image: data.image || "",
    imageAlt: data.imageAlt || "",
    draft: /^true$/i.test(data.draft || ""),
    html,
    headings,
    minutes: Math.max(1, Math.round(words / 220)),
  };
}

// Drafts are shown by `yarn dev` (to preview them) and left out of every build.
export const posts = Object.entries(files)
  .map(load)
  .filter((p) => !p.draft || import.meta.env.DEV)
  .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));

export const postByPath = (path) => posts.find((p) => p.path === path);
