import Chrome from "./Chrome.jsx";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import Overlays from "./Overlays.jsx";
import CookieConsent from "./CookieConsent.jsx";
import { ROUTES } from "../routes.js";

export default function Layout({ path, children }) {
  // Section anchors (#about, #services…) exist on the home page only, so every other page links
  // to /#about. Every real page has its own #contact section, except the privacy policy, the
  // thank-you page and the 404.
  const home = path === "/" ? "" : "/";
  const contact = ROUTES[path] && !["/privacy-policy", "/thank-you"].includes(path) ? "#contact" : "/#contact";
  return (
    <>
      <Chrome />
      <Header home={home} contact={contact} />
      <main id="main">{children}</main>
      <Footer home={home} contact={contact} />
      <Overlays />
      <CookieConsent />
    </>
  );
}
