import { PostCard, formatDate } from "../components/BlogParts.jsx";
import usePageSeo from "../hooks/usePageSeo.js";
import { pageByPath } from "../seo.js";
import { posts, postByPath } from "../blog/posts.js";

// One blog post (/blog/<slug>). The body is Markdown rendered by src/blog/markdown.js from a file in
// this repository (escaped there), so injecting it as HTML is safe.
export default function BlogPost({ path }) {
  const post = postByPath(path);
  const page = pageByPath(path);
  usePageSeo({ path, title: page.title, description: page.description });

  const sections = post.headings.filter((h) => h.level === 2);
  const more = posts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <section id="top" className="section page-hero blog-hero" aria-labelledby="post-title">
        <div className="container">
          <div className="section-head">
            <a className="breadcrumb" href="/blog">← Blog</a>
            <p className="eyebrow" data-reveal>
              <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.minutes} min read
              {post.author ? ` · ${post.author}` : ""}
            </p>
            <h1 id="post-title" className="section-title" data-split>{post.title}</h1>
            <span className="divider" aria-hidden="true"></span>
            <p className="section-lead" data-reveal>{post.description}</p>
          </div>
        </div>
      </section>

      <section className="section legal-section blog-post">
        <div className="container blog-post__grid">
          <div>
            {post.image && <img className="blog-cover" src={post.image} alt={post.imageAlt} fetchPriority="high" />}
            <article className="legal blog-body" dangerouslySetInnerHTML={{ __html: post.html }} />
            {post.updated && post.updated !== post.date && (
              <p className="blog-updated">Last updated <time dateTime={post.updated}>{formatDate(post.updated)}</time></p>
            )}
          </div>
          {sections.length >= 3 && (
            <nav className="blog-toc" aria-label="On this page">
              <p className="eyebrow">On this page</p>
              <ol>
                {sections.map((h) => (
                  <li key={h.id}><a href={`#${h.id}`}>{h.text}</a></li>
                ))}
              </ol>
            </nav>
          )}
        </div>
      </section>

      <section className="section blog-cta-section" aria-label="Talk to BuildNexa">
        <div className="container">
          <div className="blog-cta">
            <h2>See BuildNexa on your own projects.</h2>
            <p>A walkthrough built around how your teams work today.</p>
            <a href="/#contact" className="btn btn--primary"><span>Start the conversation</span><svg className="btn__icon" aria-hidden="true"><use href="#i-arrow"/></svg></a>
          </div>
        </div>
      </section>

      {more.length > 0 && (
        <section className="section blog-section" aria-labelledby="more-posts">
          <div className="container">
            <h2 id="more-posts" className="blog-more">More from the blog</h2>
            <ul className="blog-grid">
              {more.map((p) => (
                <li key={p.slug}><PostCard post={p} /></li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
