# TODO: content to confirm and assets needed

Everything below is on the site today but **unverified**. For each item, tick it if it's real, or tell me to remove it or replace it with `[TBC]`. Nothing has been deleted yet.

## Company facts — `data/company.ts`
- [ ] Founded 2019 (line 9). It also drives "7+ years" on About and the first point of the About timeline
- [ ] **Phone `+94 11 234 5678` (line 12), marked as a placeholder in the code.** Shown in the footer and on Contact (hero, error message), all read from `data/company.ts`
- [ ] Address "42 Bauddhaloka Mawatha, Colombo 07" (lines 15–16), plus the Google Maps and directions links. Shown in the footer and on Contact
- [ ] Email `hello@doclink.lk` (line 10). Footer and Contact read it from here
- [ ] **WhatsApp**: add a number to `whatsapp` in `data/company.ts` to show a WhatsApp button on Contact. Empty for now, so it's hidden
- [ ] **Company milestones** (`milestones` in `data/company.ts`, the About timeline): the year of the first client system and the launches of DocLink ERP, POS and the Doctor App. They show without years until then. The one-line description of each is also mine to confirm
- [ ] Stats: 15+ clients and 5 countries, shown on Home (`components/home/ProofBand.tsx`). About now shows only the confirmed ones (20+ projects, 7+ years, 99.9% uptime), and the other two can come back once confirmed

## Clients and results
- [ ] Client list on Home: Emaar, Street82, GRID, A-Design (`data/clients.ts`, shown in `components/home/ProofBand.tsx`). Do you have permission to name them? Logos available?
- [ ] Carousel clients with no case-study page: **NovaCare, Harbour Bites, Apex Works** (`components/DeliveredWorkCarousel.tsx`, `deliveredWork`)
- [ ] Carousel figures (`DeliveredWorkCarousel.tsx`, the `stats` on each card): 300 employees, 200 hrs/month, 94%, 3 wks, 6 tools, 34% revenue growth, 12 projects, LKR 0 lost invoices, 4 clinics, 2.4k appointments, 8 outlets, 40% faster checkout, 12 departments, 8.5k SKUs
- [ ] Carousel photos are Unsplash stock (`DeliveredWorkCarousel.tsx`, the `image` on each card) and are not client photos
- [ ] Case-study figures (`data/caseStudies.tsx`): Emaar 218–221, Street82 262–265, GRID 306–309 (incl. "LKR 490k build cost"), A-Design 350–353. Repeated in `components/pages/CaseStudies.tsx:14–48`, `components/CaseStudyCard.tsx:18–29` and `data/servicePages.ts` (`serviceCases`, shown on /services and Software)
- [ ] Case-study narratives (`data/caseStudies.tsx:226` and following, `362` and following): "300 rows", "two-tier approval", "LKR 280,000 unpaid invoices", etc.
- [ ] Case-study "photo caption" (CMS field, e.g. "Asanka Ratnayake — CFO, Emaar Holdings, Colombo") is no longer shown: it captioned an initials tile, not a photo. It can come back with a real client photo

## Testimonials (named people)
- [ ] Asanka Ratnayake, CFO, Emaar Holdings (`data/caseStudies.tsx:242–244`)
- [ ] Dilini Jayawardena, CEO, Street82 (`data/caseStudies.tsx:286–288`)
- [ ] Chathura Wickramasinghe, Managing Director, GRID Corp (`data/caseStudies.tsx:330–332`)
- [ ] Amara Perera, Principal Designer & Founder, A-Design Studio (`data/caseStudies.tsx:374–376`)

## Team — `data/team.ts` (shown on About)
- [x] Only the CEO, Tharindu Dayawansha, is listed (7 Dec 2026). The four previous names were removed
- [ ] A one or two sentence bio for Tharindu (optional), a square photo (`photo`, under `public/about/`) and a LinkedIn URL (`linkedin`). Initials show until there's a photo
- [x] "the same spreadsheet across a hundred businesses": removed from About (7 Dec 2026)

## Product and service claims
- [ ] POS: "Checkout time avg 8.2 sec", "3.4 items/transaction", "Payment success 99.8%" (`components/pages/ProductPOS.tsx:169`)
- [x] Web: "90+ on PageSpeed" and "70% of your visitors are on a phone": removed from the service copy (4 Dec 2026), live once `scripts/cms/apply-service-copy.ts` runs
- [x] Mobile: "Half the build cost" and the store ratings: removed (4 Dec 2026)
- [x] Services stats: 2–6 wks MVP, 20+ projects, 7+ years, 99.9% uptime: confirmed 4 Dec 2026
- [x] Software: release note "dashboard loads 40% faster": gone with the old hand-drawn screens
- [ ] Home hero promises: "Free 20-minute consultation", "Fixed-price quotes", "Local support in Colombo" (`components/home/Hero.tsx:10`)
- [ ] FAQ: "POS 6–10 weeks, ERP 4–6 months", "30-day warranty" and retainers, "projects in the UAE, UK, Australia and Southeast Asia" (FAQ answers in `components/home/FAQ.tsx`)
- [ ] Contact "What happens next" (`data/contactPage.ts`): "we reply within one working day", "about 20 minutes, free, no obligation", "a written plan with a fixed price"
- [ ] Contact hours "Monday to Friday, 9am to 6pm" (`hours` in `data/company.ts`)
- [ ] Contact FAQ answers (`data/contactPage.ts`): free first call, taking over other teams' systems, working outside Colombo, signing NDAs
- [ ] About commitments (`data/aboutPage.ts`): "Quoted in rupees" (LKR pricing), "one team, start to finish"
- [x] "Currently accepting new projects" with the pulsing dot: removed from Contact (7 Dec 2026)
- [ ] Trust strip: "Local Hosting & Support", "LKR Pricing", "Encrypted Patient Data", "Local Compliance Standards" (`components/TrustStrip.tsx`)

## Contact form delivery
- [ ] **Is `CONTACT_WEBHOOK_URL` set in production, and where does it go (email, Slack, a CRM)?** Without it every enquiry fails and visitors are shown the email address instead
- [ ] Confirmation email to the visitor: not built (needs an email service such as Resend). Say if you want it
- [ ] The rate limit (5 enquiries per 10 minutes per IP) is in memory, so it resets on deploy and is per server instance

## Links that go nowhere
- [ ] X, LinkedIn and Facebook URLs (`social` in `data/company.ts`). Empty, so they're hidden everywhere until filled in
- [ ] Privacy Policy and Terms of Service pages: `Footer.tsx:94–95` (both `#`)

## Assets needed from you
- [ ] **Product screenshots** (PNG, at least 2400px wide, real or demo data you're happy to show):
  - Product pages: `public/screens/{erp,pos}-hero.png` (16:10) and `public/screens/doctor-hero.png` (phone), plus one per CMS screen slot, named after its visual key, e.g. `public/screens/erp-invoice.png`, `pos-sales.png`, `doctor-records.png` (doctor ones are phone screens). Each placeholder on the page shows the exact file name it needs.
  - Homepage (add the files, then each placeholder's `src` gets set to switch it over): `public/screens/home-hero-erp.png` (ERP main dashboard, 16:10), `public/screens/home-erp.png` (ERP inventory, 16:10), `public/screens/home-pos.png` (POS checkout, 16:10), `public/screens/home-doctor.png` (Doctor App appointments, phone 1290×2796)
  - ERP: inventory, invoices, accounting, payroll, CRM, HR, rental (one per module you want shown)
  - POS: checkout screen, end-of-day report, stock view
  - Doctor App: appointments, patient record, prescription (phone screens, 1290×2796)
  - Case studies: one screen per client build, 16:10, named after the case study slug: `public/screens/case-emaar.png` (payroll), `case-street82.png` (inventory), `case-grid.png` (CRM + projects), `case-a-design.png` (projects + invoices). Used on the case studies list and as the hero of each case study page
  - Service pages: real examples of web and mobile builds you can show (they'd replace the example screens, see "Service pages" below)
- [ ] Logo as **SVG** (wordmark and icon separately), to replace the 1.3 MB PNG
- [ ] Client logos (SVG) for any client you have permission to name
- [ ] Team photos (if the team section stays)
- [ ] Office or team photo for About, 16:9, at least 1600×900, at `public/about/team.jpg`. It appears in the team section as soon as the file exists (nothing shows until then)
- [ ] Open Graph artwork, or approval for me to generate a 1200×630 card from the chosen design
- [ ] Real phone number, confirmed address, social profile URLs, privacy policy and terms text

## Repo cleanup (needs your OK)
- [ ] Delete `Design DocLink Technologies Homepage/` (old Figma Make export)
- [ ] Delete `public/ned desing.png`, `public/new desing.png`, `public/{file,globe,next,vercel,window}.svg`
- [ ] Keep `package-lock.json` or `yarn.lock` (not both). Add `tsconfig.tsbuildinfo` to `.gitignore`
- [ ] Remove the `three`, `@react-three/fiber` and `@react-three/drei` dependencies once the 3D hero is replaced

## Home page product screens (mock-ups)
- [ ] `public/screens/home-erp.png`, `home-pos.png`, `home-doctor.png` are **designed mock-ups with sample data**, not real screenshots (source: `scripts/mock-screens/*.html`, rebuild with `bash scripts/build-mock-screens.sh`). Replace each with a real screenshot of the same name: desktop shots at 1280×736 proportions (≈1.74:1), the phone shot at 9:19.5.

## Service pages (rebuilt 4 Dec 2026, see SERVICES-PLAN.md)
Drafted for the new pages and marked `[TBC]` in `data/servicePages.ts`. Tick each if it's true, or tell me to change or remove it.
- [ ] **Live CMS copy**: run `npx tsx --env-file=.env scripts/cms/apply-service-copy.ts` (dry run, 32 rows), then again with `--apply`. Until then the live pages show the old Title Case headlines
- [ ] Pricing model: fixed price per agreed scope, bigger systems split into priced phases (`listingFaq`, Software FAQ, "What the proposal puts in writing")
- [ ] Code ownership: the client owns the code, data, hosting, domain and app-store accounts once paid for (`listingFacts`, `engagement.inWriting`, FAQs)
- [ ] Warranty period after launch, then an optional monthly support plan (FAQs). The homepage FAQ says "30-day warranty"
- [ ] "Working software every week" / weekly demos (`listingFacts`, process steps)
- [ ] Software: "First version in 2 to 6 weeks" (hero fact, process headline); taking over another team's system (FAQ)
- [ ] Software security points: encrypted data, daily backups, audit log, role-limited access (CMS feature text)
- [ ] Web: "Live in 2 to 6 weeks"; rough sizes 2 / 4 / 6 weeks (`webScope`); the "What's included" and "Quoted separately" lists (`webIncluded`); clients can edit pages themselves; hosting cost "a small monthly amount"; redirects kept on redesigns
- [ ] Mobile: "In the stores in 6 to 12 weeks"; store accounts in the client's name; store checklist (`storeChecklist`); offline sync with conflict handling
- [ ] "Built with" lists (`stackGroups`): Next.js, React, TypeScript, Tailwind CSS, Flutter, React Native, Node.js, PostgreSQL, MongoDB, AWS
- [ ] Example screens: `public/screens/{software,web,mobile}-*.png` are **designed examples for made-up businesses** (Ceylon Freight & Supply, Lakeview Dental, CoolAir), tagged "Example" on the site. Source: `scripts/mock-screens/services/`. Replace with real client work you're allowed to show, same names and sizes, and drop the tag (`isExample` in `components/products/shots.ts`)
- [ ] GRID and A-Design have no screenshots on the service pages until real ones exist (`case-grid.png`, `case-a-design.png`)
- [ ] Open Graph images for the four service pages (1200×630): waiting on the same approval as the item under "Assets needed"

## Case studies (rebuilt 4 Dec 2026, see CASE-STUDIES-PLAN.md)
Migration `4_case_study_story` and the copy script (`scripts/cms/apply-case-study-copy.ts`) have both been run on the live database. Every fact below is editable in the admin (case study → Facts tab).
- [ ] **Facts drawn from the story text, per study** (`lib/cms/caseStudyDefaults.ts`, marked `[TBC]`): "built with", modules, "before" tools, "now" line, timeline steps, size. Check each in the admin
- [ ] **Street82 location**: was "Colombo & Kandy", but the story names three branches (Colombo 07, Kandy, Galle). Now "Colombo, Kandy and Galle". Which is right?
- [ ] **GRID team size**: the story says "28-person team" in one place and "28 of 30 staff" in another. Size now shows "30 staff"
- [ ] **A-Design size**: left empty (the story only says "a small core team"), so it's hidden
- [ ] **Headlines rewritten** to one idea each (e.g. Emaar: "Payroll for 300 people, done in 20 minutes"). The figures in them are the same unverified ones as the stats
- [ ] **Listing FAQ answers** (`data/caseStudyPages.ts`, `listingFaq`): "Can I speak to one of these clients?" (are any willing?), and the rest drawn from the stories
- [ ] **Two quotes**: em dashes replaced with a comma (Emaar) and a full stop (A-Design), words unchanged. Fine to publish that way, or should they be exactly as the client said them?
- [ ] **Real screenshots** replace the before/after diagram on a study: add `public/screens/case-<slug>.png` (16:10) and the name to `AVAILABLE` in `components/products/shots.ts`
- [ ] `photoCaption`, `gradient`, `visualKey` (case studies): no longer shown or edited; the database columns are kept. Drop them later?
