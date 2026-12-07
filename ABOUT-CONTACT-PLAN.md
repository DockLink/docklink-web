# About and Contact: plan to bring them up to the rest of the site

Written 4 December 2026. Covers `/about` and `/contact` (plus `app/api/contact/route.ts` and the `find-your-fit` wizard). Follows the same method as `PRODUCTS-PLAN.md`, `SERVICES-PLAN.md` and `CASE-STUDIES-PLAN.md`. Home, product, service and case-study pages are not redesigned. They only get updated CTA links (phase 3).

---

## 1. Where things stand

### About (`components/pages/About.tsx`)

1. **It still ends the old way and opens plain.** A white hero and `ProductCTA` at the end. Every rebuilt page opens navy and ends with `ClosingCTA`.
2. **It's a dead end.** It never links to a product, a service or a case study. A visitor who wants to know "who are these people" gets no route to "what have they built".
3. **The team is unverified and may not be real.** Four named people with titles and bios, all `[TBC]` in `TODO.md`, plus the open "KP" and "MF" question. Named people on an About page are a bigger risk than anywhere else on the site.
4. **A visible placeholder.** "DocLink team or office photo" (`public/about/team.jpg`) sits in the middle of the story.
5. **It repeats home.** The stats band is the home `ProofBand` figures again, and two of them (15+ clients, 5 countries) are still unconfirmed.
6. **There's no history.** "Est. 2019" is the only date. There's no "how we got here": first project, ERP, POS, Doctor App.
7. **The copy breaks the site's rules.** Em dashes throughout ("Weeks to live, not quarters — …"), "a hundred businesses" and "local-language support" are unverified, and the metadata description is 52 characters.

### Contact (`components/pages/Contact.tsx`)

1. **It's the only page still in the old style.** Hard-coded hex colours, `font-display`, `gradient-text`, `fade-up-*`, blobs and a dot grid, Title Case ("Let's Talk About Your Project", "Contact Information", "Follow Us"). The whole page is `'use client'` with `useScrollReveal`, so none of it is server-rendered.
2. **Every CTA lands on the same blank wizard.** "Book a demo" on ERP, "Get a quote" on Web, "Book a consultation" on a case study: all go to plain `/contact`, and the visitor is asked "What do you need?" again. Nothing records where they came from.
3. **The form asks the wrong questions.** Budget is "Under $2k/mo … $5k+/mo": US dollars, per month, for LKR-priced SMEs and one-off custom builds. There's no field for "what are you running on today?", which is the question the whole site is built around, and no phone field, though most Sri Lankan SME owners would rather be called.
4. **Contact details are duplicated and partly fake.** Phone, email and address are hard-coded instead of read from `data/company.ts` (the footer already reads it). The phone is a placeholder. The social buttons render with `href="#"` while `company.social` is empty.
5. **The map is a drawing.** Roads and a pin drawn in SVG, which reads as a broken map.
6. **Unverified promises with a live-looking signal.** A pulsing green "Currently accepting new projects", "< 1 business day", "Mon–Fri, 9am–6pm LKT" (all in `TODO.md`).
7. **The success state stops dead.** "Message sent!" and nothing about what happens next, and no route back into the site.
8. **Delivery is fragile.** The API only posts to `CONTACT_WEBHOOK_URL`. If it's unset in production, every lead gets a 503 (the form then shows the email fallback, which is good). There's no rate limit, and the lead doesn't say which page or product it came from.

Already built and reusable: `NavyHeroBackdrop`, `ProductHero` (`parent`, `facts`, `tone`), `Statement` with `problem`/`answer`, `ProcessTimeline`, `ProofBand`, `CountUp`, `FAQ` and `ClosingCTA` with props, `Field`, `Button`, `Card`, the spotlight and `scroll-rise` / `story-fill` / `statement-word` CSS. The wizard's step logic, honeypot and error fallback are sound and stay.

---

## 2. Principles (same as the other plans, plus two for these pages)

- One idea per section, and one motion that explains it. Nothing decorative moves.
- The resting state is the finished design. No-JS, reduced-motion and phone visitors get a complete static page.
- Gradient only on the hero, primary buttons and stat highlights. Navy for contrast bands.
- Sentence case, one name per action, no invented numbers. Anything unverified gets a `[TBC]` comment and a `TODO.md` entry.
- Server components by default, client islands only for interaction (on Contact: the form, nothing else).
- **Never fake a person or a place.** No invented team members, stock portraits or drawn maps. Show real people and a real office, or leave them out.
- **Contact should know why you came.** A visitor arriving from "Book an ERP demo" should never be asked what they need.

---

## 3. Skills used per step

| Skill | Used for |
|---|---|
| `frontend-design` | Art direction for the About timeline and the Contact hero with the form landing across the navy band |
| `ui-ux-pro-max` | Form UX: step count, field choice, errors, mobile keyboard types, success state |
| `vercel-react-best-practices` | Making Contact a server page with one form island; reading `searchParams` on the server |
| `next-dev-loop` | Checking each page in the running app after every change |
| `web-design-guidelines` | Review pass on both finished pages, especially form accessibility |
| `seo-audit` | Metadata, OG, `AboutPage` / `ContactPage` JSON-LD in phase 4 |

---

## 4. The plan

### Phase 0: shared foundations

**0.1 One source of contact facts.** `Contact.tsx` reads phone, email, address, maps link and socials from `data/company.ts`, like the footer. Add to `company`: `hours` and `responseTime` (both `[TBC]`), and optionally `whatsapp` (decision 3). Socials render only when they have a URL, everywhere.

**0.2 Context-aware contact links.** A small helper `contactHref({ intent, product, service, from })` in `lib/contact.ts` that builds e.g.
- `/contact?intent=demo&product=erp` (product pages, "Book a demo")
- `/contact?intent=quote&service=web` (service pages, "Get a quote")
- `/contact?intent=talk&from=case-studies/emaar` (case studies, About, home)

Every hard-coded `/contact` in `lib/cms/defaults.ts`, `serviceDefaults.ts`, the three mappers, `caseStudyDefaults.ts`, `data/productPages.ts`, `data/servicePages.ts`, `CaseStudyDetail.tsx`, `ProductCTA` and `About.tsx` switches to it. The navbar's "Contact" stays plain `/contact`. Unknown or missing params fall back to the normal wizard, so old links keep working.

**0.3 Company timeline data.** `data/company.ts` gets `milestones: { year, label, href? }[]`, e.g. 2019 founded, first custom build, DocLink ERP, DocLink POS, Doctor App, 20+ projects. All dates `[TBC]` until you give them (decision 2).

**0.4 Team data.** Move the team array to `data/team.ts` with an optional `photo`. What it holds depends on decision 1.

---

### Phase 1: `/about`, who we are and why that matters to you

| # | Section | Content | Motion |
|---|---|---|---|
| 1 | **Hero** (navy) | Eyebrow "About DocLink", headline "Built for businesses where the owner is still the system", sub "We build ERP, POS and custom software for Sri Lankan SMEs, from an office in Colombo." Facts: "Est. 2019", "Colombo 07", "ERP, POS and custom builds". Actions: "See what we've built" → `/case-studies`, secondary "Talk to us" | Home `enter` sequence |
| 2 | **Statement beat** (signature) | Why we exist, in the home `Statement` form: "Payroll in a **spreadsheet**. Stock in a **ledger**. Approvals on **WhatsApp**. **We build the one system that replaces them.**" Replaces the current "same spreadsheet across a hundred businesses" line (unverified) | `statement-word` fill, the three old tools struck through |
| 3 | **How we got here** | Horizontal timeline from `milestones` (stacked on phones). Each product milestone links to its page. Short founding paragraph beside it (the current "Our story" text, tightened, no em dashes) | Line fills as you scroll (`ProcessTimeline` / `story-fill`), each milestone dot lights as the line reaches it |
| 4 | **Why Sri Lankan SMEs** | Kept, tightened to two paragraphs. The three principles become three commitments, each with something that backs it: "Weeks, not quarters" → "First version in 2–6 weeks" (confirmed); "Same team after go-live"; "Priced for SMEs" → LKR pricing `[TBC]` | Existing sticky heading + `scroll-rise` stagger |
| 5 | **What we make** | Compact rows, three products and three services, each one line + link (home `Services` row style). The route from "who" to "what" that's missing today | Row sweep on hover (home) |
| 6 | **Proof** | Client names row from the CMS linking to each case study (`ProofBand` pattern) + only the **confirmed** figures: 20+ projects, 7+ years, 99.9% uptime. 15+ clients and 5 countries return once confirmed | `CountUp` (existing) |
| 7 | **Team** | Per decision 1. Real people: photo (or initials), name, role, one line, optional LinkedIn. Otherwise: a single office/team photo with a caption and no names. The "Screenshot needed"-style placeholder never shows: the section or photo hides until the file exists | `scroll-rise` stagger, avatar lift on hover (existing) |
| 8 | **ClosingCTA** | "Tell us what you're running on today" / "We'll tell you honestly whether we can help." / "Talk to us" → `contactHref({ intent: "talk", from: "about" })` | Same as home |

Removed: the separate white stats band (merged into 6) and the inline photo placeholder.

---

### Phase 2: `/contact`, one clear way in, and it knows why you came

`app/contact/page.tsx` becomes a server page. It reads `searchParams`, works out the context (ERP demo, Web quote, general) and passes it to the form, the one client island.

| # | Section | Content | Motion |
|---|---|---|---|
| 1 | **Hero** (navy, short) | Headline from context: "Book a DocLink ERP demo" / "Get a quote for your website" / default "Tell us how you work today". Sub: "A short call to understand your business. No slides, no pressure." Below: direct channels as quiet chips (email, phone, WhatsApp if decision 3) for people who hate forms | Home `enter` sequence |
| 2 | **Form + aside** (signature) | The form card lands across the navy band's lower edge, the way the product screenshots do. **Left: the form.** **Right: "What happens next"**, a 3-step vertical timeline: "We reply within one working day [TBC]" → "A 20-minute call [TBC]" → "A written plan and fixed quote [TBC]". Below it: office hours and address | Form rises into place on load; the "next" steps fill in one by one |
| 3 | **Success state** | Replaces the form in place: "Thanks, {name}. We've got it." The same "what happens next" steps with step 1 ticked, their email shown, and two routes back into the site matched to their need (e.g. ERP → the ERP case study and the ERP page) | Tick draws, steps fill |
| 4 | **Visit us** | Address card: full address, hours, "Open in Google Maps", "Get directions". The drawn map goes. Optional real map per decision 5 | None |
| 5 | **FAQ** | Is the first call free? Do I need to know exactly what I want? Can you take over a system someone else built? Do you work outside Colombo? Will you sign an NDA? Answers `[TBC]` | Accordion (existing `FAQ`) |

No `ClosingCTA` on Contact: the page is the CTA.

**The form, reworked** (`FindYourFitForm`, restyled onto `Field` / `Button` / design tokens, same 3 steps, same honeypot):

- **Step 1, What do you need?** Two cards as now, then a second choice inside each: Products → ERP / POS / Doctor App / Not sure; Custom → Software / Website / Mobile app. **Skipped entirely when the URL already says** (`?product=erp`), with a small "Booking an ERP demo · change" line instead.
- **Step 2, About your business.** "When do you want to start?" (kept). "What are you using today?" chips: Spreadsheets / Paper / Another system / Nothing yet, plus an optional short text box "Anything we should know?". Budget per decision 4 (recommended: drop it from the first contact).
- **Step 3, Who are we meeting?** Name, work email (required), phone (optional, `type="tel"`, "We'll call if you'd rather talk"), company.
- Inline validation with messages next to the field, `aria-describedby`, focus moved to the step heading on each step change, the step count announced to screen readers.

**API** (`app/api/contact/route.ts`):
- Accept and validate the new fields: `intent`, `product` / `service` (allow-listed), `today`, `message` (max 1,000 chars), `phone`, `from` (the page they came from).
- Clearer webhook text: "ERP demo request from Nimal (Acme Traders), uses spreadsheets, wants to start this quarter, from /products/erp".
- A simple per-IP rate limit (e.g. 5 per 10 minutes, in memory) on top of the honeypot.
- Confirmation email to the visitor: per decision 6.
- Check with you that `CONTACT_WEBHOOK_URL` is set in production (decision 7). Without it every lead fails.

---

### Phase 3: wire the site into it

- All CTAs switch to `contactHref` (0.2). The admin `ctaHref` fields keep working, and plain `/contact` stays valid.
- Footer: no change needed (it already reads `company.ts`). Confirm the socials appear once URLs are filled in.
- Navbar "Contact" stays a plain link, landing on the general wizard.

---

### Phase 4: SEO, polish and QA

- **Metadata.** About: "About DocLink Technologies: business software built in Colombo since 2019", 120–155 character description. Contact: "Contact DocLink Technologies: book a demo or get a quote", with a description. Canonical URLs. Contact pages with `?product=` keep the plain `/contact` canonical. One OG image each (navy, generated).
- **JSON-LD.** Extend the `Organization` in `app/layout.tsx` with `foundingDate`, `address` and `contactPoint` (only real values). Add `AboutPage` on About, `ContactPage` on Contact, `FAQPage` for the contact FAQ, `BreadcrumbList` on both.
- **Copy pass.** Sentence case, no em dashes, every unverified line `[TBC]` + `TODO.md`.
- **Verification on both pages:**
  - screenshots at 390 / 768 / 1440, with and without reduced motion
  - the form end to end: each context URL, keyboard only, screen-reader labels and errors, a failed webhook (shows the email fallback), the honeypot, the rate limit
  - with JS off: About complete; Contact shows the direct channels and address, and a working `mailto:` in place of the form
  - no horizontal scroll at 375
  - `npm run lint` and `npm run build` clean
  - Lighthouse mobile ≥ 90 for performance and accessibility
  - one CTA from each product, service and case-study page clicked through to check it lands in the right context
- **`TODO.md`.** Milestone dates, team, hours, response time, the "what happens next" promises, FAQ answers, WhatsApp, the office photo.

---

## 5. Order of work

One step at a time. Changes stay in the working tree for you to review. I commit only when you ask.

1. 0.1–0.4 Company facts, `contactHref`, milestones, team data
2. Phase 2: Contact page, form rework and API (first, because it's the one that loses leads today)
3. Phase 3: CTA links across the site
4. Phase 1: About
5. Phase 4: SEO and QA sweep

Heaviest: the form rework (context, new fields, accessibility, the API) and the About timeline.

---

## 6. Decisions needed before starting

1. **Team:** are the four people on About real, with the right names and titles? Options: show them with real photos (send the photos), show them with initials as now, or drop names and use one team/office photo. Who are "KP" and "MF"?
2. **Company milestones:** the years for founding, the first client project, and the launches of DocLink ERP, POS and the Doctor App. Without them the timeline section is left out.
3. **Phone and WhatsApp:** the real phone number (the current one is a placeholder), and whether to offer WhatsApp as a channel (very common for Sri Lankan SMEs; I'd recommend it if someone answers it).
4. **Budget question:** drop it from the form (recommended: it puts people off before the first call), keep it as LKR one-off ranges, or keep it as it is?
5. **Map:** address card with "Open in Google Maps" only (recommended: fast, no tracking), or a real Google Maps embed that loads when clicked?
6. **Confirmation email to the visitor:** skip for now (recommended), or set up an email service (e.g. Resend) so every enquiry gets an automatic "we've got it"?
7. **Lead delivery:** is `CONTACT_WEBHOOK_URL` set in production, and where does it go (email, Slack, a CRM)? If you use HubSpot or similar, leads could go straight there.
8. **Promises on Contact:** are "reply within one working day", "free 20-minute call", "Mon–Fri 9am–6pm" and "fixed quote" true? Unconfirmed ones show with `[TBC]` until you say.
