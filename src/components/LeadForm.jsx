import { LIVE_SITES, NOTE_MAX, PAINS } from "../data/leadForm.js";

// The one demo form: in the home page's top section and at the bottom of the topic pages.
// Validation and sending: src/effects/main.js. API: server/contact.js (SMTP to hello@buildnexa.io).
// Clear data-endpoint to fall back to the visitor's email app, which never reports a send that didn't happen.
export default function LeadForm({ className = "" }) {
  return (
    <form className={`form lead ${className}`} data-contact-form data-clarity-mask="true" data-endpoint="/api/contact" data-mailto="hello@buildnexa.io" noValidate data-reveal>
      <div className="lead__head">
        <h2 className="lead__title">See BuildNexa on your own projects</h2>
        <p>A walkthrough shaped around your sites, your billing cycle and your teams.</p>
      </div>

      <div className="form__row">
        <div className="field">
          <input id="f-name" name="name" type="text" autoComplete="name" placeholder=" " maxLength="100" required/>
          <label htmlFor="f-name">Full name</label>
          <span className="field__err" id="f-name-err" aria-live="polite"></span>
        </div>
        <div className="field">
          <input id="f-email" name="email" type="email" autoComplete="email" placeholder=" " maxLength="254" required/>
          <label htmlFor="f-email">Work email</label>
          <span className="field__err" id="f-email-err" aria-live="polite"></span>
        </div>
      </div>
      <div className="form__row">
        <div className="field">
          <input id="f-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder=" " required/>
          <label htmlFor="f-phone">Phone number</label>
          <span className="field__err" id="f-phone-err" aria-live="polite"></span>
        </div>
        <div className="field">
          <input id="f-company" name="company" type="text" autoComplete="organization" placeholder=" " maxLength="120" required/>
          <label htmlFor="f-company">Company name</label>
          <span className="field__err" id="f-company-err" aria-live="polite"></span>
        </div>
      </div>
      <div className="form__row">
        <div className="field field--select">
          <select id="f-sites" name="live_sites" defaultValue="">
            <option value="">Select (optional)</option>
            {LIVE_SITES.map((s) => <option key={s}>{s}</option>)}
          </select>
          <label htmlFor="f-sites">How many live sites do you run?</label>
        </div>
        <div className="field field--select">
          <select id="f-pain" name="pain" required defaultValue="">
            <option value="" disabled hidden>Select</option>
            {PAINS.map((p) => <option key={p}>{p}</option>)}
          </select>
          <label htmlFor="f-pain">What hurts most today?</label>
          <span className="field__err" id="f-pain-err" aria-live="polite"></span>
        </div>
      </div>
      <div className="field field--area">
        <textarea id="f-note" name="pain_note" rows="1" placeholder=" " maxLength={NOTE_MAX}></textarea>
        <label htmlFor="f-note">Anything you want to add? (optional)</label>
      </div>

      {/* honeypot */}
      <div className="hp" aria-hidden="true"><label>Leave empty<input type="text" name="website" tabIndex="-1" autoComplete="off"/></label></div>

      <div>
        <label className="check">
          <input type="checkbox" name="consent" id="f-consent" required/>
          <span>I agree to be contacted about my enquiry. <a href="/privacy-policy" target="_blank" rel="noopener">Privacy Policy</a></span>
        </label>
        <span className="field__err" id="f-consent-err" aria-live="polite"></span>
      </div>

      <div className="form__foot">
        <button type="submit" className="btn btn--primary">
          <span data-submit-label>Get Demo</span><svg className="btn__icon" aria-hidden="true"><use href="#i-arrow"/></svg>
        </button>
        <p className="form__status" role="status" aria-live="polite" data-form-status></p>
      </div>
    </form>
  );
}
