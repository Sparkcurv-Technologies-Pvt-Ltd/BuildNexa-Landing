import PageHero from "../components/PageHero.jsx";
import { PostCard } from "../components/BlogParts.jsx";
import usePageSeo from "../hooks/usePageSeo.js";
import { pageByPath } from "../seo.js";
import { posts } from "../blog/posts.js";

// The blog index (/blog). Only reachable when content/blog has a published post (src/routes.js).
export default function Blog() {
  const page = pageByPath("/blog");
  usePageSeo({ path: page.path, title: page.title, description: page.description });
  return (
    <>
      <PageHero
        index="BLOG"
        eyebrow="Guides and updates"
        title={<>The BuildNexa <em>blog.</em></>}
        lead="Practical notes on construction and solar EPC software: progress reporting, procurement, billing and the ledger."
      />
      <section className="section blog-section">
        <div className="container">
          <ul className="blog-grid">
            {posts.map((post) => (
              <li key={post.slug}><PostCard post={post} /></li>
            ))}
          </ul>
          <p className="blog-feed"><a href="/blog/rss.xml">Subscribe with RSS</a></p>
        </div>
      </section>
    </>
  );
}
