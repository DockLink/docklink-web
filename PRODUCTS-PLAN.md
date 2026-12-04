# Products pages: plan to bring them up to the homepage

Written 4 December 2026. Covers `/products`, `/products/erp`, `/products/pos` and `/products/doctor`, plus the admin preview routes that render the same components.

---

## 1. Where things stand

The homepage works because every section has **one idea and one motion that explains it**:

| Home section | Idea | Motion |
|---|---|---|
| `Hero` | The promise | Pinned scroll story: the gear glides in, a video scrubs, the product shot lands |
| `ProofBand` | Who and how many | Client names fill in, dividers draw, figures count up |
| `Statement` | Problem, then answer | Words fill as you scroll, and paper, Excel and WhatsApp get struck through |
| `Products` | Three products | Pinned list with progress bars, and screenshots wipe in |
| `Services` | Custom work | Sticky intro, chips light up, and rows sweep on hover |
| `FAQ` | Objections | Accordion |
| `ClosingCTA` | The ask | Navy band, the gear returns, cursor spotlight |

The product pages use the same tokens but none of that storytelling. Screenshots of the live pages (1440) show:

1. **Every product visual says "Screenshot needed".** `public/screens/` only has the three `home-*.png` mock screens. Across the four pages there are 17 placeholder slots (3 heroes and 14 CMS visual keys). This is the biggest gap.
2. **One template for all three products.** POS and Doctor are exactly `ProductHero`, `FeatureRows`, `TrustStrip`, `CaseStudyCard` and `ProductCTA`. ERP adds a module grid. Nothing is shaped by what the product is: a phone app for doctors gets the same layout as a counter till.
3. **The `/products` index is three identical stacked panels.** It doesn't help a visitor choose and has no sense of a story.
4. **The ERP page says everything twice.** The module card grid and the "How each module works" accordion list the same modules. The group headings run to 4 lines ("The full quote-to-cash and books flow.") at 60px in a 4-column sidebar.
5. **The copy breaks the site's own rules.** The CMS has Title Case headlines ("Stop Running Accounting, Inventory and Payroll on Separate Spreadsheets": 3 lines, 70+ characters), "Book a Demo" where the rest of the site says "Book a consultation", em-dash subheads, and 30–60 character SEO descriptions.
6. **The ending is weaker.** `ProductCTA` is a flat copy of `ClosingCTA`, without the gear, spotlight or grid motion. There is no FAQ, even though product pages are where objections come up (rollout time, migration from Excel, hardware, data safety).
7. **`ProductERP.tsx` is entirely `'use client'`.** Only the module explorer needs to be.

---

## 2. Principles carried over from the homepage

- One idea per section, and one motion that explains it. Nothing decorative moves.
- The resting state is the finished design. No-JS, reduced-motion and phone visitors get a complete static page (`scroll-rise`, `data-reveal`, and the stacked fallbacks).
- Pinned scroll stories run only at `lg` and above, with motion allowed. Phones get a stacked layout.
- Gradient only on the hero background, primary buttons and stat highlights. Navy for contrast bands.
- Sentence case, one name per action, no invented numbers. Anything unverified gets a `[TBC]` comment and an entry in `TODO.md`.
- Server components by default, with client islands only for interaction.
- **Each page gets a signature section that only makes sense for that product.** That keeps the four pages from looking like one template.

---

## 3. Skills used per step

| Skill | Used for |
|---|---|
| `frontend-design` | Art direction for each page's signature section and its hero composition |
| `ui-ux-pro-max` | Layout, interaction and accessibility checks on each new component (tabs, pinned stories, comparison table) |
| `vercel-react-best-practices` | Server/client split, the ERP conversion, image loading in pinned stories |
| `next-dev-loop` | Checking each page in the running app after every change (not just that it compiles) |
| `web-design-guidelines` | Review pass on each finished page |
| `seo-audit` | Metadata, OG and JSON-LD in phase 5 |

---

## 4. The plan

### Phase 0: shared foundations (do first, everything depends on it)

**0.1 Mock product screens for every slot.** This is where the most visual value comes from. Extend `scripts/mock-screens/` the same way the home screens were made: designed screens with sample data that you replace with real screenshots later.
- A shared `mock.css` (sidebar, table, card and phone chrome taken from the existing `erp.html` / `pos.html` / `doctor.html`) so the 17 screens look like one product family.
- Desktop screens at 1280×736 @2x: `erp-hero`, `pos-hero`, `erp-crm-pipeline`, `erp-crm-followups`, `erp-invoice`, `erp-accounting`, `erp-inventory`, `erp-payroll`, `pos-sales`, `pos-inventory`, `pos-branches`, `pos-eod`.
- Phone screens at 390×845 @3x: `doctor-hero`, `doctor-records`, `doctor-appointments`, `doctor-prescriptions`, `doctor-ward`.
- `build-mock-screens.sh` loops over every HTML file instead of three hard-coded calls.
- `components/products/shots.ts`: check with `existsSync` (as `Hero.tsx` does), so a slot renders the image once its file exists and the placeholder until then. Placeholders never show on production pages: if a file is missing, the slot is hidden rather than showing "Screenshot needed".
- Sample data is Sri Lankan and believable (LKR amounts, EPF/ETF, local names), with no real client names in the screens.

**0.2 `ClosingCTA` with props.** Give `components/home/ClosingCTA.tsx` optional `headline`, `sub`, `buttonLabel`, `href` and an `id` for the heading. The home page keeps its defaults. All product pages switch from `ProductCTA` to it, so they end with the gear, grid and spotlight like home. `ProductCTA` stays only while the service pages still use it.

**0.3 `FAQ` with props.** `components/home/FAQ.tsx` takes `items` and a `title`, and home passes its current list. Each product page gets its own questions.

**0.4 `ScrollStory` primitive.** Pull the pinned list and screenshot wipe out of `components/home/Products.tsx` into `components/motion/ScrollStory.tsx`: generic steps (title, body, link, shot), the `--pos` / `--drift` handler, the eager-warm image fix and the stacked fallback. Home's `Products` becomes a thin wrapper around it. **Guard:** screenshot home at 390/1440 before and after, and they must match. If the extraction gets messy, copy it rather than risk the homepage.

**0.5 `ProductHero` on navy.** Move the product hero onto the same navy as the home hero, with the gradient stage behind the shot, the gear mark faint at the edge, and the existing `HeroStage` scroll-open. The first screen of every product page then matches the first screen of home. Breadcrumb and buttons switch to their `onNavy` / `inverse` variants. It also gets a `facts` slot: 3 short facts under the buttons, like the home hero's promises.

**0.6 Copy pass in the CMS.** Update `lib/cms/defaults.ts` **and** the live rows (through the admin editors, or one seed/update script, which I'll check with you before running):
- ERP: "Accounting, stock and payroll in one place" / "One system for every department, always in sync."
- POS: "Bill fast, close the day in minutes" / "Barcode billing, live stock across branches and end-of-day reports that write themselves."
- Doctor App: "Your practice, in your pocket" / "Patient records, appointments and prescriptions on your phone, even on a ward round."
- Listing: "Software for the way your business runs" / "Three products for businesses that have outgrown spreadsheets."
- All CTAs become "Book a demo" (product pages) with one shared label constant. Sentence case throughout, and em dashes replaced.
- `listingCta`: "Explore ERP" and the others become "See the ERP" and so on, matching home.

---

### Phase 1: `/products`, a page that helps you choose

| # | Section | Content | Motion |
|---|---|---|---|
| 1 | **Hero** (navy) | H1 and subhead from the CMS. Underneath, three product "chips" (icon and name) that jump to each panel | The home `enter` sequence. The chips rise in one after another |
| 2 | **"Which one fits?" chooser** (signature) | Three plain statements: *I run a shop or restaurant* → POS, *I run an office, warehouse or team* → ERP, *I run a clinic or practice* → Doctor App. Tabs on the left, the matching screenshot and a 3-point summary on the right | Tab change crossfades the shot (180ms) and the active tab's underline slides. Arrow keys move between tabs (WAI-ARIA tabs pattern). Client island |
| 3 | **Product showcases** | Keep the three big panels, but each gets its real mock shot, 3 key points taken from its CMS features/modules, and the "See the …" link. Alternate sides | `scroll-zoom` on the shot, `shot-lift` and spotlight on hover (already in the CSS) |
| 4 | **"Works together"** | One honest line of connection: *POS sales post straight to the ERP ledger* (this comes from the POS end-of-day feature). A simple SVG: POS till → ERP ledger. Doctor App shown as standalone. Nothing invented | The connector line draws once when it reveals (`data-reveal`). Static under reduced motion |
| 5 | **Compare at a glance** | Table with rows: who it's for, where it runs (browser / counter PC or tablet / phone), what it replaces (paper ledger / cash book and stock sheet / paper files), main modules. Rollout time row only once confirmed `[TBC]` | None. On phones it becomes three stacked cards, not a sideways-scrolling table |
| 6 | **FAQ** | 4–5 questions about choosing: "Can I start with one and add another?", "Do I need new hardware?", "Can you move my Excel data across?", "Is it priced in LKR?" Answers `[TBC]` until you confirm them | Accordion |
| 7 | **ClosingCTA** | "Not sure which product fits?" / "Tell us how you work and we'll point you to the right one in 20 minutes." | Same as home |

`TrustStrip` is removed here: the comparison table and FAQ carry those points with more substance.

---

### Phase 2: `/products/erp`, the module explorer

| # | Section | Content | Motion |
|---|---|---|---|
| 1 | **Hero** (navy) | New headline. Facts: "9 modules", "LKR and EPF/ETF ready", "Runs in your browser". ERP dashboard mock on the stage | Stage opens on scroll (existing) |
| 2 | **Proof line** | One slim band: "Emaar runs payroll for 300 people on DocLink ERP" with a link to the case study. Figures come from the CMS case study (`[TBC]` like the home proof band) | `CountUp` on the figure |
| 3 | **Statement beat** | "Quotes in Word. Invoices in Excel. Payroll on a calculator. **DocLink ERP keeps them in one set of books.**" Uses the home `Statement` mechanics (word fill and strikes), made reusable through props | Same as home |
| 4 | **Module explorer** (signature) | Replaces *both* the card grid and the accordion. Left: the three groups (Sales & money, Operations, People), each listing its modules. Right: the selected module's screenshot, title, sub and captions. Modules without a write-up show their benefit and "Included" (no shot). Deep-linkable (`#crm`) | Pinned at `lg`: picking a module crossfades the shot. Phones: groups become accordions, each with the module's shot inline. Client island, roving-tabindex keyboard support |
| 5 | **"One flow, start to finish"** | Estimate → Invoice → Ledger → Payroll, as four nodes on a line, each with one sentence taken from the CMS captions ("converts to a tax invoice in one click", "every sale posts to the ledger"…) | The line draws through the nodes as the section scrolls (scroll timeline), and each node lights up as the line reaches it. Static when finished |
| 6 | **Case study** | The existing `CaseStudyCard`, upgraded with the case screenshot slot (`case-emaar`) | Spotlight |
| 7 | **FAQ** | Moving off Excel, how long a rollout takes, training, user roles, where data is hosted. `[TBC]` answers | Accordion |
| 8 | **ClosingCTA** | CMS CTA | Same as home |

Engineering: `ProductERP.tsx` becomes a server component, with `ModuleExplorer.tsx` as its only client island.

---

### Phase 3: `/products/pos`, one sale followed through

| # | Section | Content | Motion |
|---|---|---|---|
| 1 | **Hero** (navy) | New headline. Facts: "Barcode and QR payments", "Live stock across branches", "End-of-day in one click". Checkout mock on the stage | Stage opens |
| 2 | **"One sale, followed through"** (signature) | The 4 CMS features *as a sequence*: 1 Scan and charge → 2 Stock drops instantly → 3 Head office sees every branch → 4 The day closes itself. This is a real sequence, so numbering is justified | `ScrollStory` (phase 0.4): pinned list with progress bars and screenshots wiping in. Stacked on phones |
| 3 | **Counter-ready** | What runs it: PC or tablet, barcode scanner, receipt printer, cash drawer. Line icons with plain labels. **Entire list `[TBC]`: shown only once you confirm the supported hardware** | Items rise in a stagger |
| 4 | **Works with ERP** | A short split: the Z-report pushes to the ERP ledger, with a link to `/products/erp` | Connector draws once |
| 5 | **Case study** | Street82 card with the `case-street82` shot | Spotlight |
| 6 | **FAQ** | Offline billing, multiple branches, card machines, moving existing stock lists. `[TBC]` | Accordion |
| 7 | **ClosingCTA** | CMS CTA | |

The unsourced POS metrics flagged in the audit ("8.2 sec", "99.8%") stay out.

---

### Phase 4: `/products/doctor`, a phone you scroll through

| # | Section | Content | Motion |
|---|---|---|---|
| 1 | **Hero** (navy) | New headline. Phone mock rising onto the stage (the phone frame `ProductShot` already has). Facts: "Works offline", "One-handed layout", "Records, bookings and prescriptions" | Phone tilts up and settles |
| 2 | **Sticky phone story** (signature) | The phone stays centred and pinned while the 4 features scroll past on alternating sides. The screen inside the phone changes to match: records → appointments → prescription → ward round | Screen crossfades inside the fixed frame. The text block for the active feature is full ink and the others are faded. Phones: each feature with its own phone, stacked |
| 3 | **Patient data, protected** | Replaces `TrustStrip securityFocus` with a real section: who can see what (role-based access), where data lives (hosting), what happens if a phone is lost. **All `[TBC]`, and medical data claims need your sign-off before they go live** | Static |
| 4 | **"A clinic day"** (optional, cut if it feels thin) | Morning clinic → ward round → evening review, one line each. Reinforces "built for how doctors move" | Timeline line draws |
| 5 | **FAQ** | Offline use, more than one clinic, adding staff, moving paper records. `[TBC]` | Accordion |
| 6 | **ClosingCTA** | CMS CTA | |

**Claim to check:** the CMS says prescriptions are "sent to the patient's pharmacy directly". Does the app really do this? If not, it should go.

---

### Phase 5: SEO, polish and QA

- **Metadata:** 120–155 character descriptions for all four pages, canonical URLs, and a 1200×630 OG image per product (built from the mock hero shot on navy).
- **JSON-LD:** `SoftwareApplication` per product (name, category, OS, publisher). No ratings or prices unless they're real.
- **Sitemap:** fixed `lastModified` taken from the CMS `updatedAt`.
- **Admin preview:** `/admin/preview/products/*` renders the same page components, so check every phase there as well as on the live route.
- **Verification on every page:**
  - screenshots at 390 / 768 / 1440, with and without reduced motion
  - keyboard only (tabs, module explorer, FAQ), with visible focus
  - no horizontal scroll at 375
  - `npm run lint` and `npm run build` clean
  - Lighthouse mobile ≥ 90 for performance and accessibility
  - the homepage re-screenshotted to confirm it hasn't changed
- **`TODO.md`** gets every new `[TBC]` item (FAQ answers, hardware list, security claims, rollout times) and the list of mock screens to replace with real ones.

---

## 5. Order of work and commits

One commit per step, so each can be reviewed and reverted on its own.

1. Phase 0.1: mock screens and the `shots.ts` existence check
2. Phase 0.2–0.4: `ClosingCTA`, `FAQ` and `ScrollStory` take props (home verified unchanged)
3. Phase 0.5: navy `ProductHero`
4. Phase 0.6: copy pass (defaults and live CMS)
5. Phase 1: `/products`
6. Phase 2: ERP (server conversion and module explorer)
7. Phase 3: POS
8. Phase 4: Doctor App
9. Phase 5: SEO and QA sweep

Size: phases 0 and 2 are the heaviest. Phases 3 and 4 are mostly reuse once `ScrollStory` exists.

---

## 6. Decisions needed before starting

1. **Mock screens:** OK to fill all 17 product slots with designed mock screens using sample data, as on home? Otherwise those sections stay hidden until real screenshots arrive.
2. **Navy product heroes:** match the home hero (recommended), or keep the current white hero with the blue stage?
3. **New content** (FAQ answers, comparison table, POS hardware, Doctor data-protection points): OK for me to draft it marked `[TBC]`, for you to confirm before launch?
4. **Where new content lives:** start in code (`data/products/*.ts`, recommended: faster and no migration), or add CMS fields and admin editors now so it's editable from day one?
5. **CTA label on product pages:** "Book a demo" (recommended for products) or the site-wide "Book a consultation"?
