import { DecorBricks } from "./Decor.jsx";
import LeadForm from "./LeadForm.jsx";

function Details() {
  return (
    <dl className="contact__details" data-reveal>
      <div><dt>Email</dt><dd><a href="mailto:hello@buildnexa.io">hello@buildnexa.io</a></dd></div>
      <div><dt>Website</dt><dd><a href="https://buildnexa.io/" rel="noopener">buildnexa.io</a></dd></div>
    </dl>
  );
}

// Office location — keyless Google Maps embed, loads only when scrolled near
function OfficeMap() {
  return (
    <figure className="contact__map" data-reveal>
      <iframe
        title="Map showing the BuildNexa office (Sparkcurv Technologies Pvt Ltd)"
        src="https://www.google.com/maps?q=Sparkcurv+Technologies+Pvt+Ltd,+64/3+Thompson+St,+Palace+Rd,+Nagercoil,+Tamil+Nadu+629001&z=17&output=embed"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
      <figcaption>
        <span>64/3, Thompson St, Palace Rd, Nagercoil, Tamil Nadu 629001, India</span>
        <a href="https://www.google.com/maps/place/Sparkcurv+Technologies+Pvt+Ltd/@8.1832978,77.4248905,17z/data=!3m1!4b1!4m6!3m5!1s0x3b04f13ac530d79f:0x4f6d6170ffd64116!8m2!3d8.1832953!4d77.4261254!16s%2Fg%2F11z16vjx1f" target="_blank" rel="noopener">Open in Google Maps ↗</a>
      </figcaption>
    </figure>
  );
}

// Topic pages: details beside the demo form. The home page has the form at the top, so it ends
// with <Contact officeOnly />: address, email and map.
export default function Contact({ officeOnly = false }) {
  return (
    <>
      {/* ============ CONTACT ============ */}
      <section className={`section contact${officeOnly ? " contact--office" : ""}`} id={officeOnly ? "office" : "contact"} aria-labelledby="contact-title">
        <DecorBricks edge="bottom" />
        <div className="container contact__grid">
          <div className="contact__info">
            <span className="section-index">10</span>
            <p className="eyebrow" data-reveal>Contact</p>
            <h2 id="contact-title" className="section-title" data-split>Let's talk about <em>your project.</em></h2>
            <p className="section-lead" data-reveal>Tell us about your sites, teams and current tools, and we'll show you how BuildNexa would fit.</p>
            {officeOnly ? <Details /> : (
              <>
                <ol className="contact__steps" data-reveal>
                  <li><b>Share a few details</b><span>Your company, your live sites and what hurts most today.</span></li>
                  <li><b>We get in touch</b><span>By phone or email, to understand your requirements.</span></li>
                  <li><b>See it on your data</b><span>A walkthrough built around your workflows.</span></li>
                </ol>
                <Details />
                <OfficeMap />
              </>
            )}
          </div>
          {officeOnly ? <OfficeMap /> : <LeadForm />}
        </div>
      </section>
    </>
  );
}
