export const formatDate = (iso) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

// One post in a list. The title link is stretched over the whole card (blog.css), so the card is one
// click target but a crawler still sees a normal heading with a normal link.
export function PostCard({ post }) {
  return (
    <article className="blog-card">
      <p className="blog-card__meta">
        <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.minutes} min read
      </p>
      <h2><a href={post.path}>{post.title}</a></h2>
      <p className="blog-card__desc">{post.description}</p>
      {post.tags.length > 0 && <p className="blog-card__tags">{post.tags.join(" · ")}</p>}
    </article>
  );
}
