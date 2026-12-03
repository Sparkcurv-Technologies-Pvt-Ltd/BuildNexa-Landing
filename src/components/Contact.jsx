import { DecorBricks } from "./Decor.jsx";
export default function Contact() {
  return (
    <>
      {/* ============ CONTACT ============ */}
      <section className="section contact" id="contact" aria-labelledby="contact-title">
        <DecorBricks edge="bottom" />
        <div className="container contact__grid">
          <div className="contact__info">
            <span className="section-index">10</span>
            <p className="eyebrow" data-reveal>Contact</p>
            <h2 id="contact-title" className="section-title" data-split>Let's talk about <em>your project.</em></h2>
            <p className="section-lead" data-reveal>Tell us about your sites, teams and current tools, and we'll show you how BuildNexa would fit.</p>
      
            <ol className="contact__steps" data-reveal>
              <li><b>Share a few details</b><span>Your projects, modules of interest and how you work today.</span></li>
              <li><b>We get in touch</b><span>By your preferred method, to understand your requirements.</span></li>
              <li><b>See it on your data</b><span>A walkthrough built around your workflows.</span></li>
            </ol>
      
            <dl className="contact__details" data-reveal>
              <div><dt>Email</dt><dd><a href="mailto:hello@buildnexa.io">hello@buildnexa.io</a></dd></div>
              <div><dt>Website</dt><dd><a href="https://buildnexa.io/" rel="noopener">buildnexa.io</a></dd></div>
            </dl>

            {/* Office location — keyless Google Maps embed, loads only when scrolled near */}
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
          </div>
      
          {/* data-endpoint is the contact API (server/contact.js, SMTP to hello@buildnexa.io). Clear it to fall back to the visitor's email app.
               The fallback never reports a send that didn't happen. */}
          <form className="form" data-contact-form data-endpoint="/api/contact" data-mailto="hello@buildnexa.io" noValidate data-reveal>
            <div className="form__row">
              <div className="field">
                <input id="f-name" name="name" type="text" autoComplete="name" placeholder=" " required/>
                <label htmlFor="f-name">Full name</label>
                <span className="field__err" id="f-name-err" aria-live="polite"></span>
              </div>
              <div className="field">
                <input id="f-email" name="email" type="email" autoComplete="email" placeholder=" " required/>
                <label htmlFor="f-email">Work email</label>
                <span className="field__err" id="f-email-err" aria-live="polite"></span>
              </div>
            </div>
            <div className="form__row">
              <div className="field">
                <input id="f-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder=" " required/>
                <label htmlFor="f-phone">Phone</label>
                <span className="field__err" id="f-phone-err" aria-live="polite"></span>
              </div>
              <div className="field">
                <input id="f-company" name="company" type="text" autoComplete="organization" placeholder=" "/>
                <label htmlFor="f-company">Company</label>
              </div>
            </div>
            <div className="field field--select">
              <select id="f-service" name="service" required defaultValue="">
                <option value="" disabled hidden></option>
                <option>Projects &amp; DPR</option>
                <option>Procurement</option>
                <option>Inventory &amp; Stores</option>
                <option>Finance &amp; Accounting</option>
                <option>Clients &amp; Billing</option>
                <option>Assets, Plant &amp; Production</option>
                <option>Full platform</option>
                <option>Not sure yet</option>
              </select>
              <label htmlFor="f-service">I'm interested in</label>
              <span className="field__err" id="f-service-err" aria-live="polite"></span>
            </div>
      
            <fieldset className="chips-field">
              <legend>Preferred contact method</legend>
              <div className="chips-field__opts">
                <label><input type="radio" name="contact_pref" value="Email" defaultChecked/><span>Email</span></label>
                <label><input type="radio" name="contact_pref" value="Phone"/><span>Phone</span></label>
                <label><input type="radio" name="contact_pref" value="WhatsApp"/><span>WhatsApp</span></label>
              </div>
            </fieldset>
      
            <div className="field field--area">
              <textarea id="f-msg" name="message" rows="4" placeholder=" " required minLength="10"></textarea>
              <label htmlFor="f-msg">Project details</label>
              <span className="field__err" id="f-msg-err" aria-live="polite"></span>
            </div>
      
            {/* honeypot */}
            <div className="hp" aria-hidden="true"><label>Leave empty<input type="text" name="website" tabIndex="-1" autoComplete="off"/></label></div>
      
            <label className="check">
              <input type="checkbox" name="consent" id="f-consent" required/>
              <span>I agree to be contacted about my enquiry. <a href="/privacy-policy" target="_blank" rel="noopener">Privacy Policy</a></span>
            </label>
            <span className="field__err" id="f-consent-err" aria-live="polite"></span>
      
            <div className="form__foot">
              <button type="submit" className="btn btn--primary">
                <span data-submit-label>Send message</span><svg className="btn__icon" aria-hidden="true"><use href="#i-arrow"/></svg>
              </button>
              <p className="form__status" role="status" aria-live="polite" data-form-status></p>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
