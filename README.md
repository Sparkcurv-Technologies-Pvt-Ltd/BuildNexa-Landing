# BuildNexa — Marketing Website

Marketing site (home page, six feature pages, a privacy policy and a thank-you page, each prerendered) for the BuildNexa construction ERP, built with Vite + React (JavaScript). Its only backend is a small contact-form API, there's no database, and it doesn't link to the ERP app (app.buildnexa.io).

```
index.html            <head> (SEO meta, JSON-LD for Organization, WebSite and SoftwareApplication, fonts) + #root
src/main.jsx          entry: imports the stylesheets, hydrates the prerendered page (renders it in yarn dev)
src/entry-server.jsx  renders <App /> to HTML for scripts/prerender.js
src/App.jsx           page layout; starts the interaction layer once after first render
src/components/       one component per section: Header, Hero, About, Modules, Solutions,
                      Roles, Compliance, Why, Process, Compare, Projects, Faq, Cta, Contact,
                      Footer, plus Chrome (skip link, SVG sprite) and Overlays
                      (project dialog, toasts, command menu)
src/effects/          interaction layer that works on the rendered DOM:
                      main.js   reveals, header, scroll effects, hero video reel, project dialog, contact form
                      kit.js    toasts, command menu (Ctrl/⌘ K), accordion, tabs, compare toggle, calculator
                      depth.js  hero parallax, section numerals, scale-in panels, console tilt-up
                      smooth.js eased nav-link jumps and sliding nav pill (wheel/touch scrolling stays native)
src/styles/           styles.css (base), glass.css, kit.css, depth.css, theme.css (design system), device-preview.css (CTA laptop, tablet and phone)
public/assets/        brand icons, photos (img/), hero clips (video/)
public/robots.txt, public/sitemap.xml (update <lastmod> when the page content changes; /thank-you is noindex and not listed)
scripts/prerender.js  after the build, writes the rendered page into dist/index.html
```

## Develop
```
yarn install
yarn dev           # http://localhost:5173
yarn build         # static output in dist/, with the page prerendered into index.html
yarn preview       # serves dist/ at http://localhost:4173
```

## Deploy
The site is the static `dist/` folder plus one small Node process for the contact form. On the buildnexa.io server (Ubuntu, nginx), from the checkout (assumed `/var/www/buildnexa-landing`):

```
git pull
yarn install --frozen-lockfile
yarn build                      # writes dist/, including 404.html and one folder per page
```

First time only (needs Node 22.9+):
```
cp -n .env.example .env         # fill in SMTP_* (smtp.hostinger.com, port 465); never commit it
sudo nano /etc/systemd/system/buildnexa-contact.service      # paste the unit below
sudo systemctl daemon-reload && sudo systemctl enable --now buildnexa-contact
```
The service unit (check `WorkingDirectory`, `User` and the path to `node` against the server):
```ini
[Unit]
Description=BuildNexa website contact form API
After=network.target

[Service]
WorkingDirectory=/var/www/buildnexa-landing
ExecStart=/usr/bin/node --env-file-if-exists=.env server/contact.js
User=www-data
Restart=always
RestartSec=5

[Install]
WantedBy=multi-user.target
```
Then add this inside the HTTPS `server { }` block of the buildnexa.io nginx file and run `sudo nginx -t && sudo systemctl reload nginx`:
```nginx
location = /api/contact {
    client_max_body_size 16k;
    proxy_pass http://127.0.0.1:8787;      # the PORT in .env
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
}
```
After a later change to `server/contact.js` or `src/data/leadForm.js`, run `sudo systemctl restart buildnexa-contact` straight after the build. An old service rejects a new form.

A full site file (http and www redirects, HSTS, HTTP/2, caching, real 404s) is kept in the repo's history, not in the folder tree: `git show de315a0:deploy/nginx.conf`. It replaces the existing file instead of adding to it, so back that up and check `root` and the certificate paths first. Remove any other enabled nginx file that also claims `buildnexa.io`.

Check afterwards (the first four only if you installed the full site file):
```
curl -sI https://www.buildnexa.io/            # 301 to https://buildnexa.io/
curl -sI --http2 https://buildnexa.io/        # HTTP/2 200, Strict-Transport-Security
curl -sI https://buildnexa.io/procurement     # 200, no redirect
curl -sI https://buildnexa.io/no-such-page    # 404
curl -s -X POST https://buildnexa.io/api/contact -H 'Content-Type: application/json' -d '{}'   # {"error":"Invalid fields",...}
```
Then send one real message through the form and confirm it arrives.

## Design system (`src/styles/theme.css`)
The site uses only the four logo colours.

| Token | Value | Use |
|---|---|---|
| `--c-charcoal` | `#2F3540` | Page background, text on light sections |
| `--c-crimson` | `#9A0129` | Buttons, badges, nav pill, contact panel; accent text on light sections only |
| `--c-mist` | `#D4E2E9` | Accent text and focus rings on dark; Why/Projects/FAQ background |
| `--c-snow` | `#FEFEFE` | Primary text on dark, About and Roles background, cards on light sections |
| `--glass-card-bg` / `--glass-panel-bg` | `rgba(254,254,254,.08 / .12)` | Glass surfaces |
| `--glass-red-bg` | `rgba(154,1,41,.78)` | Contact panel, accent card |

Crimson on charcoal is 1.4:1, so on dark surfaces crimson is used only as a fill (white text on crimson is 8.7:1). Legacy names (`--c-red`, `--c-navy`, `--blue`…) are aliases of these four. Black shadow alphas and `#000` mask stops remain for depth and masking.

**Type:** Bricolage Grotesque for headings, buttons, nav and labels (bold 700 for display, medium 500 for UI), and Inter for body copy. The hero title and closing call-to-action are 60px, section headings 52px.

Radius is 18px for cards and pill-shaped for buttons. Blur is 16px, applied only to the navbar, service cards, dialogs and toasts. The demo form is solid charcoal, so it stays readable over the hero video. Without `backdrop-filter`, these surfaces fall back to near-opaque charcoal.

## Content sources
- **Product facts** come from the BuildNexa repo: `memory/docs/platform_module_guide.md`, `memory/docs/user_manual.md`, the app's sidebar (`navConfig.js`), routes (`App.js`) and roles (`backend/app/models/enums.py`).
- **Not claimed:** features that aren't built yet (Joint Measurement, Certify RA Bills, Site Measurements), and integrations not in the product (MS Project, AutoCAD, e-invoicing, bank reconciliation, offline mode, native mobile app).
- **Brand icon** is `/brand/buildnexa-icon.png` from buildnexa.io, resized.

## Before launch
- **Contact:** `hello@buildnexa.io` is the only contact detail shown, and the form's mail fallback goes there. Add a phone number, address or social profiles only if they're real.
- **Projects section:** describes who BuildNexa is for. It contains no client names or results. Add real, client-approved case studies to `src/components/Projects.jsx` and the `projects` array in `src/effects/main.js` when you have them.
- **Commitments:** check the wording in "Why choose us" and the FAQ answers.
- **Social image:** `/assets/og-image.png` (1200×630) is the logo with the tagline. Check it with a link preview before launch.
- **Legal pages:** the privacy policy (`src/pages/PrivacyPolicy.jsx`) is written from what the code does and has not had a legal review. There is no Terms page and no cookie consent banner.

## Google tag
`index.html` loads the Google Tag Manager container `GTM-5MDSP29H` first in `<head>`, on every page. Marketing manages the tags inside it from Tag Manager (today: one Google Ads tag, no Google Analytics). Update the privacy policy when a new kind of tag is added. A local build sends real hits to the ad account.

## Search and AI answers
- **Prerendering:** `yarn build` writes the full page into `dist/index.html`. AI crawlers such as GPTBot, ClaudeBot and PerplexityBot don't run JavaScript, so without this they see an empty page. Check with `curl -s https://buildnexa.io/ | grep "What is BuildNexa"`.
- **FAQ:** the questions live in one list in `src/components/Faq.jsx`, which renders both the accordion and the FAQPage JSON-LD. Lead each answer with the direct answer, and use only product facts.
- **Entity facts:** the JSON-LD in `index.html` names the company, product, contact and maker. Keep them identical on LinkedIn, directories and review sites.
- **Hosting:** if the site goes behind Cloudflare, check that its AI-bot blocking is off, or the crawlers above get a 403 even though robots.txt allows them.

## Blog

Posts are Markdown files in `content/blog/`, one file per post. Nothing about the blog is public until at least one post is published: with none, there is no `/blog` page, no sitemap entry and no footer link. Posts that are drafts (`draft: true`) show in `yarn dev` so you can preview them, and are left out of every build.

**To publish a post**
1. Copy `content/blog/example-how-to-write-a-post.md` (it demonstrates every supported format) to a new file. **The file name is the web address**: `ra-billing-guide.md` becomes `buildnexa.io/blog/ra-billing-guide`. Use lowercase letters, numbers and hyphens, and do not rename it later (that changes the address).
2. Fill in the lines between the `---` marks at the top, write the post below them, and set `draft: false`.
3. `yarn build`, then deploy as usual (pull, `yarn install`, `yarn build` on the server). The build fails with a plain message if a required line is missing or a date is wrong.

| Line at the top | |
|---|---|
| `title` | required; becomes the page's one H1 and the page title (`<title>` is "title \| BuildNexa") |
| `description` | required; the search-result snippet and social preview. Aim for 120 to 160 characters |
| `date` | required, `2026-12-31` form |
| `updated` | optional, same form; shown on the post and sent to search engines as the modified date |
| `author` | optional; leave out or write `BuildNexa Team` for the company, any other name is treated as a person |
| `tags` | optional, comma separated |
| `seoTitle` | optional; replaces "title \| BuildNexa" in the browser tab and search results when the full title is too long (aim under 60 characters) |
| `image`, `imageAlt` | optional cover, for example `/assets/blog/cover.webp` (file in `public/assets/blog/`); `imageAlt` is then required. Used on the post and as the social-share image (1200x630 works best); without it the site's default card is used |
| `draft` | `true` keeps it out of the build |

**Formatting:** `##` sections and `###` sub-sections (a single `#` also becomes `##`, because the title is the H1), paragraphs, `**bold**`, `*italic*`, `[links](/ra-billing)`, bullet and numbered lists, `>` quotes, `---` rules, pipe tables, fenced code blocks, and images as `![describe it](/assets/blog/pic.webp)`. Raw HTML is shown as text, not run. Three or more `##` sections add an "On this page" list beside the post.

**What the build does for each post (`scripts/prerender.js`):** writes `dist/blog/<slug>/index.html` with its own title, description and canonical link, `og:type=article` and article tags, `BlogPosting` and breadcrumb structured data, adds the post (and `/blog`) to `dist/sitemap.xml` (the static pages stay listed by hand in `public/sitemap.xml`), and writes `dist/blog/rss.xml`. `/blog` lists every published post, newest first. Each post ends with a "Start the conversation" link and up to three other posts.

**Not done yet:** the post text itself (the example is a draft), a "Blog" link in the top menu (only the footer links to it, so decide where it belongs), pagination and tag pages (the index lists every post, fine for the first few dozen), and per-post images (add the files, then point `image` at them).

## Thank-you page and conversion
After the contact form is sent, the visitor is taken to `/thank-you` (`src/pages/ThankYou.jsx`). That page fires Marketing's Google Ads conversion (`AW-18588245083/FQ80CI267MMdENu4yJ9F`, value 1 INR) once. The form sets a `bn_lead_sent` flag in `sessionStorage` and the page clears it, so reloading, bookmarking or opening `/thank-you` directly is not counted. The page is `noindex` and not in the sitemap. If the visitor's browser blocks storage, the page still opens but no conversion is sent.

## Contact form
- **One form:** `src/components/LeadForm.jsx` is the demo form in the home page's top section (`#contact`) and at the bottom of the topic pages. The home page ends with the office details only (`#office`).
- **Fields:** name, work email, phone, company, what hurts most and consent are required; live sites and the note are optional. The choices are in `src/data/leadForm.js`, shared with the API, so after changing them rebuild the site **and** restart `buildnexa-contact`.
- **Sending:** the form POSTs JSON to `/api/contact` (`data-endpoint` in `src/components/LeadForm.jsx`). The API in `server/contact.js` validates the fields, then emails them to `hello@buildnexa.io` over SMTP, with the visitor's address as Reply-To.
- **Phone:** required, 8 to 18 digits (spaces, brackets, dashes and a leading + allowed). Checked in the form and again in `server/contact.js`.
- **Setup:** copy `.env.example` to `.env` and fill in the `SMTP_*` values. `SMTP_FROM` must be an address your SMTP account may send from. The domain's mail is on Hostinger: `SMTP_HOST=smtp.hostinger.com`, `SMTP_PORT=465` (587 did not get through from the development network), `SMTP_USER` the mailbox address, `SMTP_PASSWORD` its password in quotes.
- **Run locally:** `yarn dev` (site on :5173) and `yarn server` (API on :8787) in two terminals. Vite proxies `/api` to the API.
- **Production:** serve the API on the same origin as the site under `/api/contact` (for example a reverse proxy to `localhost:8787`). `SMTP_*` stay on the server, never in the built site.
- **Checks:** the API rejects invalid fields (400), rate-limits each IP to 5 messages per 10 minutes (429), and caps request size at 16 KB. The rate limit is in memory, so it resets on restart.
- **States:** the form validates fields inline, shows a spinner while sending, and shows success or error states. A failed send shows an error and never a false "sent" message.
- **If the API is down:** the form shows an error and asks the visitor to email `hello@buildnexa.io`.
- **Spam:** a honeypot field silently drops bot submissions.

## Office map
The contact panel embeds a keyless, lazy-loaded Google Maps view of Sparkcurv Technologies Pvt Ltd (8.1832953, 77.4261254), with an "Open in Google Maps" link. To change the location, edit the iframe `src` in `src/components/Contact.jsx`.

## Hero video
Six clips play in order (`public/assets/video/`, 540p–720p, about 24 MB total), about 6 seconds each (`data-clip-seconds` on the `<video>` in `src/components/Hero.jsx`). Two stacked `<video>` layers crossfade, with the next clip preloaded underneath, so there's never a gap between clips. Visitors who use reduce-motion or data-saver see only the poster (`/assets/img/hero-video-poster.webp`, a frame of clip 1), and a pause button is shown while the video plays. All clips are from Pexels under the [Pexels License](https://www.pexels.com/license/): free for commercial use, attribution not required.

| File | Creator | Source |
|---|---|---|
| hero-1-city.mp4 | K (@kelly) | pexels.com/video/10391644 |
| hero-2-engineers.mp4 | Mikael Blomkvist | pexels.com/video/8964796 |
| hero-3-tower.mp4 | utopia 36 | pexels.com/video/14055246 |
| hero-4-site.mp4 | Sururi Ballıdağ | pexels.com/video/18563093 |
| hero-5-sitelead.mp4 | Mikael Blomkvist | pexels.com/video/8964729 |
| hero-6-solar.mp4 | Braeson Holland | pexels.com/video/8851160 |

## CTA device preview
`src/components/DevicePreview.jsx` (used by `Cta.jsx`) + `src/styles/device-preview.css`. A laptop, a tablet and a phone, all placed in percentages of one box so every device shows at every width.

The laptop uses `public/assets/img/buildnexa-previewsite.webp` (1366 px wide), the tablet `buildnexa-previewsite-tablet.webp` (1280 px wide, shown cropped to the tablet's 4:3 screen) and the phone `buildnexa-previewsite-mobile.webp` (600 px wide): real screenshots of the app's Project 360 overview, taken at 1920x1080, 1280x800 and a phone width. Check them for names and figures you do not want public before replacing them.


## Photography
All photos are from Unsplash under the [Unsplash License](https://unsplash.com/license): free for commercial use, attribution appreciated but not required. They're served locally as WebP.

| File | Photographer | Source |
|---|---|---|
| about-frame.webp | Jacek Dylag | unsplash.com/photos/nhCPOp4A2Xo |
| svc-cranes.webp | Artem Labunsky | unsplash.com/photos/c9p30E94OUU |
| svc-laptop.webp | ThisisEngineering | unsplash.com/photos/3Z3gnA99PL8 |
| svc-team.webp | Adhitya Sibikumar | unsplash.com/photos/9j0HxsTPBlk |
| svc-blueprints.webp | Vooglam Eyewear | unsplash.com/photos/0dhIl78b__o |
| svc-city-cranes.webp | Raymond Yeung | unsplash.com/photos/hbe2OSnR4vU |
| svc-field.webp | Mufid Majnun | unsplash.com/photos/6203Ynp5ZqE |
| work-highrise.webp | Tomas | unsplash.com/photos/Mcn1Ky7jzZU |
| work-steel.webp | Zoshua Colah | unsplash.com/photos/oLSGrgTrfSs |
| work-framing.webp | Josh Olalde | unsplash.com/photos/X1P1_EDNnok |
| work-solar.webp | Chirayu Trivedi | unsplash.com/photos/twOIx6I35tk |

## Accessibility & performance
- **Keyboard:** skip link, visible focus rings, a mobile menu that closes with Esc and returns focus, tabs that support arrow keys and Home/End, a native `<details>` accordion, and a native `<dialog>` for project details.
- **Images:** every image has alt text, below-the-fold images lazy-load, and explicit `width`/`height` attributes prevent layout shift.
- **Reduced motion:** `prefers-reduced-motion` turns off parallax, eased nav-link jumps, entrance animations and the hero video.
- **Responsive:** tested with no horizontal overflow at 320, 390, 768 and 1440px.
- **Known:** axe-core flags the semi-transparent header's nav links when the header floats over light sections, and the selected role tab (a false alarm: its white label sits on the crimson pill, not the tab bar).
