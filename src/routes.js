import Home from "./pages/Home.jsx";
import DailyProgressReporting from "./pages/DailyProgressReporting.jsx";
import Procurement from "./pages/Procurement.jsx";
import RaBilling from "./pages/RaBilling.jsx";
import SolarEpc from "./pages/SolarEpc.jsx";
import TallyIntegration from "./pages/TallyIntegration.jsx";
import AiFeatures from "./pages/AiFeatures.jsx";
import PrivacyPolicy from "./pages/PrivacyPolicy.jsx";
import ThankYou from "./pages/ThankYou.jsx";
import Blog from "./pages/Blog.jsx";
import BlogPost from "./pages/BlogPost.jsx";
import NotFound from "./pages/NotFound.jsx";
import { posts, postByPath } from "./blog/posts.js";

// Every route here needs an entry in src/seo.js (title/description) and in
// public/sitemap.xml (except noindex pages such as /thank-you), and scripts/prerender.js writes
// one dist/<path>/index.html per entry.
export const ROUTES = {
  "/": Home,
  "/daily-progress-reporting": DailyProgressReporting,
  "/procurement": Procurement,
  "/ra-billing": RaBilling,
  "/solar-epc": SolarEpc,
  "/tally-integration": TallyIntegration,
  "/ai-construction-erp": AiFeatures,
  "/privacy-policy": PrivacyPolicy,
  "/thank-you": ThankYou,
};

// /blog and /blog/<slug> are not listed above: they exist only when content/blog has a published post
// (src/blog/posts.js), and scripts/prerender.js writes them from the same list.
export function pageFor(path) {
  if (ROUTES[path]) return ROUTES[path];
  if (posts.length && path === "/blog") return Blog;
  if (postByPath(path)) return BlogPost;
  return NotFound;
}
