import PageHero from "../components/PageHero.jsx";
import usePageSeo from "../hooks/usePageSeo.js";
import { pageByPath } from "../seo.js";

// Every statement here describes what the site does today. Update this page (and the date) when the
// contact form, server/contact.js, an embed or a tag in Google Tag Manager changes what is collected.
const UPDATED = "11 December 2026";
const MAIL = <a href="mailto:hello@buildnexa.io">hello@buildnexa.io</a>;
const out = (href, label) => <a href={href} target="_blank" rel="noopener">{label}</a>;

export default function PrivacyPolicy() {
  usePageSeo(pageByPath("/privacy-policy"));
  return (
    <>
      <PageHero
        index="PRIVACY"
        eyebrow={`Last updated ${UPDATED}`}
        title={<>Privacy <em>Policy.</em></>}
        lead="What this website collects about you, why, and what you can ask us to do with it."
      />

      <section className="section legal-section">
        <div className="container legal">
          <h2>Who we are</h2>
          <p>This website, buildnexa.io, is run by Sparkcurv Technologies Pvt Ltd, 64/3, Thompson St, Palace Rd, Nagercoil, Tamil Nadu 629001, India (“BuildNexa”, “we”, “us”).</p>
          <p>This policy covers this website only. It does not cover the information that customers keep inside the BuildNexa software.</p>

          <h2>Information you send us</h2>
          <p><strong>Contact form.</strong> Your name, work email, phone number, company name (optional), what you are interested in, how you prefer to be contacted, and your message. The form sends these to our mailbox, {MAIL}. We use them to reply to your enquiry and arrange a demonstration, and you agree to being contacted when you tick the box on the form.</p>
          <p><strong>Email and updates.</strong> If you email us, we receive your email address and what you write. The “Stay in the loop” box opens your own email app with a message to us; nothing reaches us until you send it.</p>

          <h2>Information collected automatically</h2>
          <ul>
            <li><strong>Server records.</strong> Like most websites, our web server may record your IP address, browser type, the page requested and the time. We use this to run and protect the site.</li>
            <li><strong>Spam protection.</strong> When you submit the contact form, your IP address is held in the server’s memory to limit repeated messages. It is not saved to a database.</li>
          </ul>

          <h2>Your cookie choice</h2>
          <p>On your first visit a banner asks which cookies you allow: analytics (Microsoft Clarity) and advertising (Google Ads). Until you choose, and if you refuse, neither sets cookies. We keep your choice in your browser for up to a year, then ask again. You can change it at any time with “Cookie settings” at the bottom of every page.</p>

          <h2>Cookies and advertising</h2>
          <p>We use Google Tag Manager to load Google’s advertising tag (Google Ads). We use it to measure our advertising and we may use it to show BuildNexa advertisements to people who have visited this website, known as remarketing. Google’s advertising cookies are used only if you allow advertising cookies. If you do not, Google’s tag still tells Google, without cookies, that a page was viewed or an enquiry was sent, so that we can count visits and enquiries from our advertising, but it is not used for remarketing.</p>
          <p>Third-party vendors, including Google, use cookies and similar technology to show those advertisements on other websites based on your past visits here. The tag may record the pages you visit and actions such as scrolling, following links to other websites, downloading files, watching videos and submitting forms. After you send the contact form we show a thank-you page, and Google Ads is told that it was shown, so that we can count how many enquiries come from our advertising. If Google's enhanced conversions are switched on for our account and you allow advertising cookies, the tag may also read the email address and phone number you type into the contact form, scramble them (a one-way hash) and send them to Google, which uses them to match your visit with a Google account when measuring our advertising.</p>
          <p>You can control this:</p>
          <ul>
            <li>Use “Cookie settings” at the bottom of any page to allow or refuse advertising cookies.</li>
            <li>Change or turn off personalised advertising in {out("https://myadcenter.google.com/", "Google My Ad Center")}.</li>
            <li>Opt out of advertising cookies from participating companies on the {out("https://optout.networkadvertising.org/", "Network Advertising Initiative page")}.</li>
            <li>Block or delete cookies in your browser settings. You can still read this website without them.</li>
          </ul>
          <p>Google explains {out("https://policies.google.com/technologies/partner-sites", "how it uses information from websites that use its services")}.</p>

          <h2>How we improve this website</h2>
          <p>If you allow analytics cookies, we use Microsoft Clarity to see how visitors use this website, so that we can make it easier to use. If you do not, Clarity is not loaded. Clarity records how you move around our pages, such as mouse movements, clicks, scrolling and the pages you visit, and shows them to us as heatmaps and replays of visits. It uses cookies and similar technology, and collects details such as your browser, device and approximate location. What you type into the forms on this website is hidden before anything is sent to Microsoft. The data is stored by Microsoft and may be processed outside India. See {out("https://privacy.microsoft.com/privacystatement", "Microsoft’s Privacy Statement")}. You can withdraw your permission with “Cookie settings” at the bottom of any page, or block Clarity’s cookies in your browser settings.</p>

          <h2>Other services on this website</h2>
          <p>Fonts are loaded from Google Fonts, and the office map on our contact sections is provided by Google Maps. To load them your browser connects to Google, which receives your IP address and browser details, and the map may set cookies. See {out("https://policies.google.com/privacy", "Google’s Privacy Policy")}.</p>

          <h2>Who receives your information</h2>
          <p>Google and Microsoft, as described above, and the companies that provide our website hosting and email, who handle it for us. We may also disclose information when the law requires it. Some of these companies may process information outside India.</p>

          <h2>How long we keep it</h2>
          <p>We keep enquiries for as long as we need them to respond and to keep a record of our business discussions, or until you ask us to delete them, unless the law requires us to keep them. Google and Microsoft decide how long their cookies last.</p>

          <h2>Your choices and rights</h2>
          <p>You can ask us for a copy of the information we hold about you, ask us to correct or delete it, or ask us to stop contacting you. Email {MAIL}. We may need to confirm who you are before we act.</p>

          <h2>Questions and changes</h2>
          <p>Send questions or complaints about this policy to {MAIL} or to the address above. If what we collect changes, we will update this page and the date at the top.</p>
        </div>
      </section>
    </>
  );
}
