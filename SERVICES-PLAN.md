# Services pages: plan to bring them up to the homepage and product pages

Written 4 December 2026. Covers `/services`, `/services/software`, `/services/web` and `/services/mobile`, plus `/admin/preview/services/*`, which renders the same components. Follows the same method as `PRODUCTS-PLAN.md`. The homepage and the product pages are not touched.

---

## 1. Where things stand

The product pages now each tell one story with one signature section. The service pages are still the old template:

1. **The three detail pages are one template.** `ServicePage` = white `ProductHero` → `FeatureRows` → `ProcessTimeline` → `ProductCTA`. Web and Mobile are 6-line wrappers. Nothing is shaped by the service: a mobile app build reads exactly like a website build.
2. **Every visual is a placeholder.** `public/screens/` has no service screens. That's 16 empty slots: 3 heroes and 13 CMS visual keys (`software-*` ×5, `web-*` ×4, `mobile-*` ×4), plus `case-grid` and `case-a-design`.
3. **The `/services` index is a card grid.** A flagship panel, two small cards and a "Marketing, coming soon" card, then a stat band of unverified figures. It doesn't answer the visitor's first real question: *do I need a product or a custom build?*
4. **The copy breaks the site's rules.** Title Case headlines ("Business Software Built Around How You Actually Work"), em dashes in almost every sub, "Get a Quote" with a capital Q, "Explore" as the card link, 40–60 character SEO descriptions, and swipes like "not just to look good on Behance".
5. **Unsourced claims are live** (already in `TODO.md`): "90+ on PageSpeed", "70% of your visitors are on a phone", "Half the build cost", "Enterprise-grade protection", "2–6 wks", "99.9% uptime", "20+ projects", "7+ years", and GRID/A-Design figures.
6. **The ending is the weak one.** All four pages still end with `ProductCTA`, not the homepage `ClosingCTA` the product pages now use. No FAQ, although services are where the hard questions come up: price, who owns the code, what happens after launch.
7. **Dead code.** `components/services/ServiceVisual.tsx` (513 lines of hand-drawn mini screens, emoji included) isn't imported anywhere.

What already exists from the products work and can be reused as is: navy `ProductHero` with `facts`, `ScrollStory`, `PhoneStory`, `WorksTogether`, `CompareTable`, `FAQ` and `ClosingCTA` with props, `Statement` with `strikeWords`, `ProcessTimeline`, `CountUp`, `shots.ts`, and the mock-screen kit (`scripts/mock-screens/products/_kit.css`, `_phone.css`).

---

## 2. Principles (same as products, plus two for services)

- One idea per section, one motion that explains it. Nothing decorative moves.
- The resting state is the finished design: no-JS, reduced motion and phones get a complete static page.
- Pinned stories only at `lg` and above with motion allowed. Phones get stacked layouts.
- Gradient only on the hero, primary buttons and stat highlights. Navy for contrast bands.
- Sentence case, one name per action, no invented numbers. Unverified = `[TBC]` comment + `TODO.md` entry.
- Server components by default; client islands only for interaction.
- **Each page gets a signature section only that service could have.**
- **Services sell a process, not a product.** Where a product page shows the software, a service page shows *how working with us goes* and *what you walk away with*. Every page answers: what you get, how long, what it costs to keep, who owns it.
- **Mock screens of client work are labelled as examples.** A designed screen of a fictional client site must never read as a real portfolio piece. Example screens carry a small "Example" tag and use made-up business names; real client work only appears through the case studies.

---

## 3. Skills used per step

| Skill | Used for |
|---|---|
| `frontend-design` | Art direction for each signature section and the service hero compositions |
| `ui-ux-pro-max` | Layout, interaction and accessibility checks on each new component (fork, annotated page, offline demo) |
| `vercel-react-best-practices` | Server/client split, keeping the new interactive pieces as small islands |
| `next-dev-loop` | Checking each page in the running app after every change |
| `web-design-guidelines` | Review pass on each finished page |
| `seo-audit` | Metadata, OG and `Service` JSON-LD in phase 5 |

---

## 4. The plan

### Phase 0: shared foundations

**0.1 Mock screens for every service slot.** Same kit and build script as the product screens, in `scripts/mock-screens/services/`. Added to `AVAILABLE` in `shots.ts`.
- **Software** (a fictional client's custom system, same family as the ERP screens but its own accent so it isn't mistaken for DocLink ERP): `software-hero` (operations dashboard), `software-workflow` (PO approval flow designer), `software-rbac` (permissions matrix), `software-integrations` (connected services list with sync status), `software-support` (release notes / changelog), `software-security` (audit log).
- **Web** (example sites for fictional Sri Lankan businesses): `web-hero` (a hotel or clinic landing page in a browser), `web-seo` (search results with the site ranking, schematic, no Google branding), `web-cwv` (a speed report with three vitals, sample values), `web-conversion` (enquiry funnel chart), `web-responsive` (same page on desktop, tablet, phone).
- **Mobile** (an example field-service or delivery app): `mobile-hero` (phone), `mobile-ui` (phone), `mobile-offline` (phone, "3 jobs waiting to sync"), `mobile-cross-platform` (iOS and Android side by side), `mobile-app-stores` (store listing page, generic, no ratings).
- **Case studies:** `case-grid`, `case-a-design`. These depict real clients, so they are built from what you tell me their systems do, or left out until real screenshots exist (decision 2).
- `phoneKeys` in `shots.ts` gains `mobile-hero` (it's already phone via `heroShotFor`).
- Sample data stays Sri Lankan and believable (LKR, local names), no real client names.

**0.2 `ServiceHero` = navy `ProductHero`.** Switch services to `tone="navy"` with `facts` (three short facts under the buttons). Breadcrumb "Services". The flagship badge stays on Software only.

**0.3 Rebuild `ServicePage` into building blocks, not one template.** Each page component composes its own sections (as the product pages do). `ServicePage.tsx` is deleted once all three are rebuilt; the shared pieces stay: hero, `FeatureRows`, `ProcessTimeline`, case cards, `FAQ`, `ClosingCTA`.

**0.4 New content in code:** `data/servicePages.ts` (hero facts, the listing fork, each signature section's content, "what you get" lists, FAQs), with one `quoteCta` constant. Headlines, features and process steps stay in the CMS.

**0.5 Copy pass**, in `lib/cms/serviceDefaults.ts` **and** the live rows via `scripts/cms/apply-service-copy.ts` (dry run unless `--apply`, same as the product script; I'll check with you before running it):
- Listing: "Software built around how you work" / "When a ready-made product doesn't fit, we design and build one that does: business systems, websites and mobile apps."
- Software: "Software built around how you already work" / "We map your process first, then build the system to match it. No template with your logo on it."
- Web: "A website that brings in enquiries" / "Fast, easy to find on Google and built around one clear next step for every visitor."
- Mobile: "Your business, in your customers' pockets" / "One app for iOS and Android, built to work without a signal and published to both stores by us."
- Process headlines: "From first call to live software", "Live in 2 to 6 weeks [TBC]", "In the stores in 6 to 12 weeks [TBC]".
- Card links: "Explore" → "See software development", etc. CTAs: "Get a quote" everywhere on service pages (decision 4).
- Sentence case throughout, em dashes out, the "Behance" and "Enterprise-grade" lines rewritten, unsourced numbers removed or marked `[TBC]`.

**0.6 Cleanup.** Delete `ServiceVisual.tsx`. Move `ServiceSoftware`'s hard-coded GRID/A-Design cases into `data/servicePages.ts` (single source, still `[TBC]`).

---

### Phase 1: `/services`, product or custom?

| # | Section | Content | Motion |
|---|---|---|---|
| 1 | **Hero** (navy) | New headline and sub. Facts: "Fixed-price proposals [TBC]", "Weekly demos while we build", "You own the code [TBC]". Three discipline chips that jump down the page | Home `enter` sequence, chips rise one after another |
| 2 | **"Product or custom?"** (signature) | One question, two honest answers side by side. *Use one of our products if* you run a shop, office or clinic that works like most → links to `/products`. *Build custom if* your process is what makes you different, you need to connect systems, or your customers need an app → continues down the page | A single line splits into two branches as it reveals (`data-reveal`, like `WorksTogether`). Static under reduced motion. Stacks on phones |
| 3 | **Three disciplines** | Software as the wide flagship panel with its hero shot; Web (browser shot) and Mobile (phone shot) as two equal panels below, each with 3 points of what you get and "See …" link. "Marketing, coming soon" is removed (decision 5) | `scroll-zoom` on shots, spotlight and `shot-lift` on hover |
| 4 | **How every project runs** | The shared engagement model in 5 steps: Discovery call → Written proposal → Build with weekly demos → Launch and training → Support. Beside it, "What you get in writing": scope, fixed price, timeline, who owns what `[TBC]` | `ProcessTimeline` line fill |
| 5 | **Built with** | The home "Built with" chips grouped by discipline (Web: Next.js, React… / Mobile: Flutter… / Backend and cloud: Node.js, PostgreSQL, AWS) | Chips light up in a stagger (home `service-chip`) |
| 6 | **Proof** | GRID and A-Design case cards with their shots. The stat band stays only for figures you confirm; otherwise it goes | `CountUp` on confirmed figures |
| 7 | **FAQ** | How is it priced? Who owns the code? What does support cost after launch? Can you work with our existing systems? Can you take over a project another team started? Answers `[TBC]` | Accordion |
| 8 | **ClosingCTA** | "Tell us what you need to build" / "We'll come back with a scope, a timeline and a price." / Get a quote | Same as home |

---

### Phase 2: `/services/software`, your workflow, built (flagship)

| # | Section | Content | Motion |
|---|---|---|---|
| 1 | **Hero** (navy) | New headline. Facts: "Scoped to your workflow", "MVP in 2 to 6 weeks [TBC]", "Support after launch". Flagship badge. Dashboard mock on the stage | Stage opens on scroll |
| 2 | **Statement beat** | "Approvals on WhatsApp. Stock in a notebook. Reports done by hand on Friday night. **We build the one system that replaces them.**" | Home `Statement`: words fill, the three tools get struck through |
| 3 | **"From your process to your software"** (signature) | One real-feeling workflow, a purchase order, shown in three states as you scroll: (1) *How it works today*: sketched boxes and arrows, hand-drawn feel, a WhatsApp and a spreadsheet in the loop; (2) *Mapped in discovery*: the same flow as clean nodes with roles (staff → manager under LKR 50k → finance above → paid); (3) *Built*: the `software-workflow` screen. This is what discovery actually produces, so it sells the flagship | Pinned at `lg`: the diagram redraws from sketch to clean nodes (SVG path morph via stroke-dash, no library), then the screen wipes in over it. Phones: three stacked panels |
| 4 | **What's built in** | The 5 CMS features as `FeatureRows` with their mocks: workflow, permissions, integrations, support, security. The security row says what's actually included (encryption, backups, audit log) with `[TBC]` on each, no "enterprise-grade" | Existing `scroll-rise` / `scroll-zoom` |
| 5 | **Connects to what you run** | A hub diagram: your system in the middle, spokes to accounting software, payment gateways, WhatsApp Business, Google Workspace, "your other tools". Text labels only, no third-party logos. Links to `/products/erp` as "or connect to DocLink ERP" | Spokes draw out from the centre once |
| 6 | **Process** | `ProcessTimeline` with the 6 CMS steps, new headline | Line fill (existing) |
| 7 | **Case studies** | GRID and A-Design cards with shots | Spotlight |
| 8 | **FAQ** | Fixed price or time and materials? Who owns the code and hosting? What if we need changes mid-build? What does a support retainer cover? `[TBC]` | Accordion |
| 9 | **ClosingCTA** | CMS CTA | |

---

### Phase 3: `/services/web`, a page that does its job

| # | Section | Content | Motion |
|---|---|---|---|
| 1 | **Hero** (navy) | New headline. Facts: "Built mobile-first", "SEO set up from day one", "Live in 2 to 6 weeks [TBC]". Example site in a browser on the stage, tagged "Example" | Stage opens |
| 2 | **"Every section has one job"** (signature) | An annotated example landing page (fictional hotel or clinic, tagged "Example"). Five numbered callouts down its side: clear headline → one main action → proof → WhatsApp button → contact form that's short. Each callout is one sentence on *why*. Sells conversion-focused UX better than a claim | Pinned at `lg`: the page scrolls inside its browser frame while callouts highlight the matching region in turn (scroll-driven). Phones: the page image once, callouts listed beneath with numbers |
| 3 | **Fast and findable** | The SEO and Core Web Vitals features as two `FeatureRows` with their mocks. "90+ on PageSpeed" stays out unless confirmed; the copy says what we *do* (image optimisation, code splitting, structured data) | Existing |
| 4 | **One site, every screen** | The same example page shown on desktop, tablet and phone | Pinned at `lg`: one frame narrows from desktop to phone as you scroll and the page reflows (CSS container queries on a live HTML mini-page, not an image). Phones: the three sizes side by side, static |
| 5 | **What's included** | A plain checklist: design, build, SEO setup, analytics, contact forms to email or WhatsApp, hosting and domain setup, a way to edit your own content `[TBC]`, training. And what's extra | Ticks draw in a stagger |
| 6 | **Timeline** | `ProcessTimeline` (4 steps), plus a simple scope bar: landing page ≈ 2 weeks → full site ≈ 6 weeks `[TBC]` | Line fill |
| 7 | **FAQ** | Can I edit it myself? Who hosts it, and what does that cost per year? Do you do the domain? Can you redesign our current site? `[TBC]` | Accordion |
| 8 | **ClosingCTA** | CMS CTA | |

---

### Phase 4: `/services/mobile`, one app, both stores, works offline

| # | Section | Content | Motion |
|---|---|---|---|
| 1 | **Hero** (navy) | New headline. Facts: "iOS and Android from one codebase", "Works without a signal", "Published to both stores by us". Example app phone on the stage | Phone rises and settles (as Doctor App) |
| 2 | **"One codebase, two stores"** | A single code card in the centre, an iPhone and an Android phone either side showing the same screen with each platform's small differences (back gesture, nav bar). Copy explains Flutter in one sentence. "Half the build cost" stays out unless confirmed | The two phones slide out from behind the code card once on reveal |
| 3 | **"Try going offline"** (signature) | An interactive phone: a field worker's job list. A switch above it: *Signal on / off*. Turn it off and complete two jobs: they show "Saved on phone". Turn it back on: they tick over to "Synced" one by one. Shows offline-first in five seconds without a paragraph of explanation | Client island. Real `role="switch"`, keyboard operable, a live region announces the sync. Reduced motion: state changes without the tick animation. No-JS: a static before/after pair |
| 4 | **Designed for each phone** | The UI/UX feature with the `mobile-ui` phone mock, `FeatureRows` style | Existing |
| 5 | **We handle the stores** | A checklist of what we do: developer accounts, store listings and screenshots, privacy policy page, review submission, OS updates after launch. No ratings or review counts unless they're a real client app you can name | Ticks draw in a stagger |
| 6 | **Timeline** | `ProcessTimeline` (5 CMS steps) | Line fill |
| 7 | **Works with your system** | Short band: the app can connect to custom software we build or to DocLink ERP. Links to `/services/software` and `/products/erp`. Mentions the Doctor App as a mobile app we built and run ourselves, linking `/products/doctor` (this is real proof, unlike invented store ratings) | Connector draws (`WorksTogether`) |
| 8 | **FAQ** | Flutter or native? What does it cost to keep it in the stores? Who owns the developer accounts? Can it work offline? `[TBC]` | Accordion |
| 9 | **ClosingCTA** | CMS CTA | |

---

### Phase 5: SEO, polish and QA

- **Metadata:** 120–155 character descriptions for all four pages, canonical URLs, OG image per page (1200×630, built from each hero mock on navy).
- **JSON-LD:** `Service` per detail page (name, provider = DocLink Technologies, areaServed = Sri Lanka, serviceType). `FAQPage` on each FAQ. No prices or ratings.
- **Internal links:** products ↔ services cross-links (fork on `/services`, ERP link on software and mobile, Doctor App on mobile).
- **Admin preview:** check `/admin/preview/services` and `/admin/preview/services/[slug]` after every phase.
- **Verification on every page:**
  - screenshots at 390 / 768 / 1440, with and without reduced motion
  - keyboard only (FAQ, offline switch, any pinned story skip links), visible focus
  - no horizontal scroll at 375
  - `npm run lint` and `npm run build` clean
  - Lighthouse mobile ≥ 90 for performance and accessibility
  - home and the four product pages re-screenshotted to confirm nothing changed
- **`TODO.md`:** every new `[TBC]` (pricing model, code ownership, timelines, hosting costs, security points, stats, "what's included"), the mock screens to replace, and old claims removed.

---

## 5. Order of work and commits

One commit per step:

1. 0.1 Service mock screens and `shots.ts`
2. 0.2–0.4 Navy service hero, `data/servicePages.ts`, page building blocks
3. 0.5 Copy pass (defaults, then the live CMS after you OK the dry run)
4. 0.6 Cleanup (`ServiceVisual.tsx`, case data)
5. Phase 1: `/services`
6. Phase 2: Software
7. Phase 3: Web
8. Phase 4: Mobile
9. Phase 5: SEO and QA sweep

Heaviest: 0.1 (about 16 screens), the software workflow morph and the web annotated page. The offline demo is small but needs careful accessibility work.

---

## 6. Decisions needed before starting

1. **Mock screens:** OK to fill the service slots with designed example screens (fictional businesses, tagged "Example"), as on the product pages?
2. **GRID and A-Design case screens:** describe what you built for them so I can mock their systems, or leave those shots out until you have real screenshots?
3. **New content** (FAQ answers, "what's included", pricing model, code ownership, timelines): OK to draft it marked `[TBC]` for you to confirm before launch?
4. **CTA label on service pages:** "Get a quote" (recommended, it's what a service buyer wants) or the site-wide "Book a consultation"?
5. **"Marketing, coming soon" card:** remove it (recommended: an unlinked "coming soon" weakens the page), or keep it?
6. **Stats band** (2–6 wks, 20+ projects, 7+ years, 99.9% uptime): which of these are true? Anything unconfirmed gets removed rather than shown as `[TBC]`.
