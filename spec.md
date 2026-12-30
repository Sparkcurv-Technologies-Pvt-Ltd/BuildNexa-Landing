# Home page rewrite: spec

| | |
|---|---|
| Status | Approved, built and reviewed on 30 December 2026. Not live until the server steps in section 9 are done. |
| Date | 30 December 2026 |
| Source | `BuildNexa - Landing Page content.docx`, plus the owner's answers in the interview on 30 December 2026 |
| Site | buildnexa.io (this repo). Pages are React components in `src/`, turned into static HTML by `yarn build`. |

## 1. Goal

Rewrite the home page around "construction management software for contractors and solar EPC teams", and get more demo requests by putting a short form at the top of the page.

**Out of scope:** changes to the ERP itself, new pages, blog posts, the look of the thank-you page, and the wording of the six topic pages (apart from the form and the FAQ answers they share with the home page).

## 2. Decisions

| # | Question | Decision |
|---|---|---|
| D1 | Top of the page | New headline on the left, form card on the right, current video still playing behind |
| D2 | Old enquiry form on the home page | Removed. One form, at the top. Office address, email and map stay at the bottom. |
| D3 | Sections the document leaves out | All kept: Roles, product screenshots, project cards, before/after comparison |
| D4 | Leakage section | Keep the calculator with the document's words, starting at ₹10 Cr and 1%. The fixed table is not used. |
| D5 | "How many live sites do you run?" | Pick a range. Optional. |
| D6 | "What hurts most today?" | Pick list, required, with an optional note |
| D7 | Required fields | Full name, work email, phone, company name, what hurts most, consent tick box |
| D8 | The six topic pages with the old form | Use the new form too |
| D9 | Industries and project cards | One section: 8 industry cards, then the 4 photo cards. The scrolling industry strip goes. |
| D10 | FAQs | The document's 7 on the home page. The other 3 stay for the topic pages that use them. |
| D11 | Shortcut boxes under the top section | Removed |
| D12 | Google title and description | No change |
| D13 | Claims that go further than the ERP | Document's wording kept. See section 7. |
| D14 | Release | Built in one go. The owner reviews it in the browser before anything is committed or pushed. |

## 3. Page order

The order matches today's page, so the section numbers (01 to 10) and menu links keep working.

| # | Section | File in `src/components/` | Link | Change |
|---|---|---|---|---|
| | Top section with form | `Hero.jsx` | `#top`, form card `#contact` | New words, form added. Shortcut boxes and strip removed. |
| 01 | Introduction | `About.jsx` | `#about` | New words |
| 02 | Platform modules | `Modules.jsx` | `#services` | New words |
| 03 | How it connects | `Solutions.jsx` | `#solutions` | New words, animated panel stays |
| 04 | Roles | `Roles.jsx` | `#roles` | No change |
| | Compliance and billing | `Compliance.jsx` | `#local-title` | New words, chips become 4 labelled points |
| 05 | Why choose BuildNexa | `Why.jsx` | `#why` | New words |
| 06 | Roadmap | `Process.jsx` | `#process` | New words |
| 07 | Cost of leakage | `Compare.jsx` | `#compare` | New words, new calculator start values |
| 08 | Industries and projects | `Projects.jsx` | `#work` | 8 cards added above the 4 photo cards |
| 09 | FAQ | `Faq.jsx`, `src/data/faqs.js` | `#faq` | 7 questions, new words |
| | Closing call to action | `Cta.jsx` | `#contact` button | New words, screenshots stay |
| 10 | Office and contact details | `Contact.jsx` | `#office` on the home page | Address, email and map only |

## 4. Page wording

Use this text exactly. Keep the small label above a heading unless it repeats the heading (remove "Why choose us" and "Built for how contracting works here").

### Top section

- **Label:** CONSTRUCTION MANAGEMENT SOFTWARE FOR CONTRACTORS AND SOLAR EPC TEAMS
- **H1:** Build with certainty. Bill with proof.
- **Text:** BuildNexa construction management software unites site progress, procurement, stores, subcontractors, RA billing and accounts in one verifiable record. Every rupee traces back to the document that moved it.
- **Proof points:** WBS linked DPR · Indent to payment · GST and TDS handled · Tally compatible export
- **Form heading:** See BuildNexa on your own projects
- **Form text:** A walkthrough shaped around your sites, your billing cycle and your teams.
- **Button:** Get Demo

### 01 Introduction

- **H2:** Construction management software by BuildNexa
- **Text:** Projects seldom lose money in one dramatic moment. They lose it in small gaps between site, stores and accounts. BuildNexa, a construction ERP built for Indian contracting, closes those gaps at the source. Indent, GRN, JMR, RA bill and ledger speak to one another, so progress, material and money remain one truth.
- **One record per project:** every PO, GRN, service bill, RA bill and journal carries its project.
- **Progress without retyping:** WBS linked documents update the daily progress report themselves.
- **Books under watch:** closed periods stay closed, corrections reverse cleanly, and nine checks run every night.

### 02 Platform modules

- **H2:** Everything a construction business runs on, in one place.
- **Text:** Six modules. One shared ledger. The same names your teams will see in the product.

| Card | Text |
|---|---|
| Projects and DPR | Construction project management software with daily progress report software at its heart. WBS, weightages, Plan versus Actual, Master Schedule and Project 360. |
| Finance and Accounting | Journals, periods, year end, financial statements and ageing on the same ledger your sites post to, with Tally compatible export. |
| Procurement | Construction procurement software from indent to payment for materials, and service requisition to work order, JMR and service bill for subcontractors. |
| Clients and Billing | RA billing software for contractors, from tenders and contracts to RA bills, advances, payments and the client ledger. |
| Assets, Plant and Production | Asset register, depreciation, equipment logbook, hire orders, weighbridge, plant production and dispatch, all inside the project record. |
| Inventory and Stores | Construction inventory software for site stores and warehouses. Receipts, issues, returns and transfers, costed and tied to the ledger. |

Card pictures, icons and links stay as they are.

### 03 How it connects

- **H2:** The links that keep every number honest.
- **Purchase order to progress:** PO and GRN lines carry a WBS item, so ordered and received quantities fill the Materials DPR automatically. Cancel a document and the figures recalculate.
- **Measured work to service bill:** Work orders carry WBS items too. A JMR, capped at the work order quantity plus ten percent, becomes a service bill that books cost, splits retention and TDS, and moves the Construction DPR.
- **Daily posting to clean close:** Nine nightly integrity checks test journals, stock, GRIR, receivables, payables and duplicate postings. Errors surface the next morning, not at audit.

### Compliance and billing

- **H2:** Built for how contracting works here. Compliance and billing, handled natively.
- **Text:** RA bills, retention, GST, TDS and an auditor who wants Tally. BuildNexa was built in this grammar, not translated into it.
- **RA billing:** contract value multiplied by cumulative percentage complete, less amounts already billed.
- **Tax:** GST tax codes and a TDS register for 194C, 194I, 194J and 194Q, with retention and TDS defaults per client.
- **Control:** statutory approval expiry alerts, period lock, year end and a complete audit log.
- **Familiar tools:** Tally compatible XML export, Excel workbook import, CSV export, WhatsApp reminders and email approvals.

### 05 Why choose BuildNexa

- **H2:** Why choose BuildNexa
- **Text:** Because one WBS link ties progress to money. That single discipline removes double entry, exposes leakage early and gives owners, project heads and accounts the same number at the same time.
- **Connected:** DPR, procurement, stores, billing and ledger update one another.
- **Checked:** nine automated checks guard the books every night.
- **Configurable:** approvals, numbering, tax codes and WBS templates follow your rules.
- **Alert:** overdue work, low stock and expiring approvals announce themselves.
- **Practical:** import your existing Excel DPR trackers, with a preview before anything is created.

### 06 Roadmap

- **H2:** From setup to audit, one connected journey.

| Step | Text |
|---|---|
| 1. Set up | Companies, accounts, tax codes and approvals. |
| 2. Win the work | Client, contract value and retention defaults. |
| 3. Plan | WBS and weightages drive percentage complete. |
| 4. Procure and build | POs, GRNs, work orders and JMRs feed the DPR. |
| 5. Bill and collect | RA bills, payments and client ledger. |
| 6. Close and audit | Period close, statements and Tally export. |

### 07 Cost of leakage

- **H2:** What could leakage be costing you?
- **Text:** Untraced material. Subcontractor billing beyond measurement. Duplicate bills. Forgotten retention. Progress earned but never billed. Small losses, repeated across sites, quietly consume margin.
- **Material:** GRNs update stock and DPR together; every movement is costed to a project.
- **Subcontractors:** bills rise from measured JMR quantity, capped against the work order.
- **Billing:** RA bills draw from cumulative progress, with retention and TDS applied by default.
- **Payments:** purchase bills are matched against PO and GRN before money leaves.
- **Calculator heading:** Find your number before it finds your margin.
- **Calculator note:** Illustration only, by simple arithmetic. Your percentage is the number worth finding.
- **Calculator button:** Book my walkthrough
- **Before/after comparison:** stays, with today's line "Spreadsheets break at three sites." as its smaller heading.

The calculator starts at ₹10 Cr, 1% leakage and 40% recovery, so it first shows ₹10 L leakage and ₹4 L recovery. Slider limits don't change.

### 08 Industries and projects

- **H2:** Our industries
- **Text:** Born in solar EPC delivery. At home wherever work is contracted, measured and billed on progress.

| Card | Text |
|---|---|
| General contractors | Several sites, one standard of control across the portfolio. |
| Real estate developers | Project cost, contractor billing and collections in one view. |
| Infrastructure | Progress, stores and accounts kept in step over long, exacting projects. |
| Solar EPC | Solar EPC project management software with DC and AC capacity, reusable WBS templates and weightage based billing. |
| Engineering firms | Drawings and approvals with owners and dates, and alerts before delay spreads. |
| Subcontractors | Work orders, measurement and service bills in one trail, retention visible. |
| Industrial projects | Plant, equipment, production and dispatch inside the project record. |
| Multi company groups | Many companies, one discipline, with roles deciding who sees what. |

Below them come the 4 photo cards and their pop-ups, unchanged, under today's line "Built for the work you actually do." as a smaller heading.

### 09 FAQ

- **H2:** Questions, answered.

| `id` in `faqs.js` | Question | Answer |
|---|---|---|
| `what-is-buildnexa` | What is BuildNexa? | Construction management software and a construction ERP for contractors and solar EPC companies, covering DPR, procurement, stores, subcontractors, RA billing and the general ledger in one web application. |
| `excel-import` | Can we import our Excel DPR trackers? | Yes. Workbook Import previews WBS items, quantities and dates row by row before creating anything. |
| `dpr-sync` | How does progress reach the DPR? | PO, GRN and work order lines carry WBS items, so transactions update Materials and Construction DPR without retyping. |
| `gst-tds` | Does it handle GST, TDS and retention? | Yes. GST tax codes, TDS for 194C, 194I, 194J and 194Q, and per client retention and TDS defaults on RA bills. |
| `tally` | Does BuildNexa work with Tally? | Yes. Period vouchers export as Tally compatible XML for your statutory auditor. |
| `cancel-mistake` | What if a posting is wrong? | Cancel it. BuildNexa checks downstream links, posts a reversal, reverses stock and recalculates the DPR. History is never quietly edited. |
| `mobile` | Can site teams use a phone? | Yes. BuildNexa runs in the browser with a mobile layout. No separate application to install. |

- `ra-bill-calc`, `roles` and `solar-only` stay in `faqs.js` for the topic pages, but not on the home page or in its FAQ data for Google.
- Topic pages share these answers, so they pick up the new wording too.

### Closing call to action

- **H2:** Have something ambitious in mind? Let us engineer it together.
- **Text:** See BuildNexa on your own projects, in a walkthrough built around how your teams work today.
- **Button:** Book my walkthrough

## 5. The form

One shared component, used in the home page's top section and at the bottom of the AI Features, Daily Progress Reporting, Procurement, RA Billing, Solar EPC and Tally Integration pages.

| Field | Name sent | Type | Required | Rule |
|---|---|---|---|---|
| Full name | `name` | Text | Yes | 2 to 100 characters |
| Work email | `email` | Email | Yes | Valid address, up to 254 characters |
| Phone number | `phone` | Phone | Yes | Same rule as today: 8 to 18 digits, spaces, brackets or dashes |
| Company name | `company` | Text | Yes | 2 to 120 characters |
| How many live sites do you run? | `live_sites` | Pick list | No | None yet, 1, 2 to 5, 6 to 10, 11 to 25, More than 25 |
| What hurts most today? | `pain` | Pick list | Yes | Material going missing, Subcontractor bills, Late RA billing, Daily progress reports, Accounts not matching site, Something else |
| Anything you want to add? | `pain_note` | Small text box | No | Up to 1,000 characters |
| I agree to be contacted about my enquiry. Privacy Policy | `consent` | Tick box | Yes | Must be ticked |
| Hidden spam trap | `website` | Hidden | No | Same as today: if filled, the message is silently dropped |

"I'm interested in", "Preferred contact method" and "Project details" are removed.

**Behaviour**

- The button says "Get Demo" on every page, and "Sending…" while it sends.
- After a successful send the visitor goes to `/thank-you`, exactly as today, so the Google Ads conversion still counts once per enquiry.
- A failed send shows an error with the email address. It never claims a message was sent when it wasn't.
- The form stays masked from Microsoft Clarity recordings (`data-clarity-mask="true"`).
- The top section moves and fades as the page scrolls. The form card must not, because opening a phone keyboard scrolls the page.
- The card has a solid background, so the text is readable over any video frame.
- On phones the order is headline, text, form, proof points.

**Email sent to the team**

- Subject: `New demo request: <company>, <live sites> live sites`. Leave out the sites part if it wasn't answered.
- Body: every field on its own line, then the note. Replying goes to the visitor.

## 6. Other files that must change

| File | Change |
|---|---|
| `server/contact.js` | Accept and check the new fields, stop requiring `service` and `message`, new email subject and body |
| `src/effects/main.js` | New form rules, button label and email-app fallback. The project pop-up button fills in "Project details" and "I'm interested in" today; both are going, so it should fill the note instead. |
| `src/effects/kit.js` | Command menu (Ctrl K): rename "Featured projects" to "Industries and projects". "Contact" and "Start a project" go to the form. |
| `src/components/Header.jsx` | "Request a demo" becomes "Get Demo", in both the top bar and the phone menu |
| `src/pages/PrivacyPolicy.jsx` | "Contact form" paragraph: list the new fields, remove the old ones, company no longer optional. New date. |
| `src/styles/` | Form card, industry cards, phone layout. Remove styles for the strip and shortcut boxes. |
| `README.md` | Contact form section |

Every existing `#contact` link must still land on a form: the top section on the home page, the bottom of the page on topic pages.

## 7. Claims the product doesn't fully support

The document's wording is used, by the owner's decision (D13). These were checked by reading the ERP code on the laptop. The live ERP was not checked.

| Claim | Where it appears | What the ERP does | Status |
|---|---|---|---|
| Excel import previews every row before creating anything | Why, FAQ | Imports as soon as the button is pressed, then shows a report. No preview was found on any branch on the laptop. | **False today.** A client may load a wrong workbook expecting to check it first. Fix by building the preview, or by using: "Upload your Excel DPR tracker and get a report of what was created, updated and skipped." |
| Purchase bills are matched against PO and GRN before money leaves | Leakage | Matched, but a user can skip it by giving a reason, and lines not linked to a GRN aren't checked | Stronger than the product |
| Email approvals | Compliance | The email says a document is waiting. The approver still has to log in. | Stronger than the product |
| Nine checks run every night | Introduction, How it connects, Why | All nine exist. They run only when the server's scheduler is switched on. | The owner says it is on. Not checked by us. |

Confirmed in the code: the JMR limit of work order quantity plus 10%, the four TDS sections, DC and AC capacity, and the RA bill formula. Other claims were not checked one by one.

## 8. Done when

1. Every line in section 4 appears on the page, word for word, with one H1.
2. The form is visible without scrolling at 1366 × 768 and larger.
3. At 320, 375, 390 and 412 px wide there is no sideways scroll, and everything tappable is at least 44 px high.
4. The form card doesn't move or fade while someone is typing, including with a phone keyboard open.
5. A complete form sends one email with every field, opens `/thank-you`, and fires the conversion once. Reloading that page doesn't fire it again.
6. Each missing required field shows its own message, and the server rejects the same gaps if the browser check is skipped.
7. The form can be sent without choosing live sites or adding a note.
8. The form works on the home page and all six topic pages.
9. Every menu, footer, card, pop-up and command menu link lands in the right place.
10. The calculator first shows ₹10 L leakage and ₹4 L recovery.
11. The home page's FAQ data for Google has exactly the 7 questions shown.
12. The cookie banner still works and doesn't cover the "Get Demo" button once it is answered.
13. Scrolling is as smooth as today (about 20 ms per frame in the last check), and the page doesn't jump while loading.
14. `yarn build` passes and no link on the site is broken.

## 9. Release

1. Build on the laptop. Check in the VS Code browser at desktop and phone sizes.
2. The owner reviews. Changes are made until approved.
3. Commit and push to `main` when the owner says so.
4. On the live server, in this order and without a gap, because the old contact service rejects the new form:
   ```
   git pull
   yarn install --frozen-lockfile
   yarn build
   sudo systemctl restart buildnexa-contact
   ```
5. Send one real test enquiry from the live site. Check that the email arrives and the thank-you page opens.

**Must be fixed first:** when last checked, the live site answered 405 to form submissions because the contact service had not been set up there. The new page depends entirely on this form, so complete "First time only" in the README before release.

## 10. Smaller choices

Not covered in the interview. Approved as shown.

| # | Point | Choice used |
|---|---|---|
| Q1 | Choices in the "What hurts most today?" list | The six in section 5 |
| Q2 | Ranges for live sites | The six in section 5 |
| Q3 | Top bar button | "Get Demo", to match the form |
| Q4 | Industry card style | Icon, title and one line. No new photos. |
| Q5 | Headings for the before/after comparison and project cards | Today's headings, made smaller |
