# Case studies: plan to bring them up to the homepage, product and service pages

Written 4 December 2026. Covers `/case-studies` and `/case-studies/[id]` (Emaar, Street82, GRID, A-Design), plus `/admin/preview/case-studies/*`, which renders the same components. Follows the same method as `PRODUCTS-PLAN.md` and `SERVICES-PLAN.md`. Home, product and service pages are not redesigned. They only get updated links and case cards (phase 3).

---

## 1. Where things stand

The product and service pages now each tell one story. The case studies are still the first-pass template:

1. **The old ending is still here.** Both pages end with `ProductCTA`. Every other rebuilt page ends with the homepage `ClosingCTA` (gear, grid, spotlight). The listing and detail heroes are also plain white, while products and services use the navy `ProductHero` with `facts`.
2. **Every visual is a placeholder.** `public/screens/` has no `case-*.png`, so the lead panel, the three cards and all four detail heroes show "Screenshot needed". These are real clients, so unlike products and services they can't just be filled with mock screens (decision 1).
3. **A case study doesn't say what was built.** Emaar runs on ERP payroll, Street82 on POS, and GRID and A-Design on custom builds. The pages never say so and never link to `/products/erp`, `/products/pos` or `/services/software`. Proof and offer are disconnected. Product pages link to cases through `relatedCaseStudyId`, but nothing links back.
4. **All four stories read the same.** Hero → stats → text sections → quote → CTA. The best story in each one is *before → after*: spreadsheets and WhatsApp replaced by one system. It's buried in paragraph text, though the homepage `Statement` already tells exactly that story.
5. **The detail page is a wall of text.** It has four long sections with no at-a-glance summary (who, what was built, how long), no timeline, and no "next story" at the end. The reader leaves through the footer.
6. **The copy breaks the site's rules.** The listing has "Real Businesses, Real Results", the eyebrow "Case Studies" and the CTA "Book a Consultation" (Title Case). The section bodies are full of em dashes ("From 6% variance to 0.2% — in the first full month"). SEO titles are just the client name, and the listing description is 54 characters.
7. **Unverified figures and named testimonials are live** (already in `TODO.md`): every stat, "LKR 490k build cost", "34% revenue growth", and four named people with titles. These are real companies and people, so this risk is higher than on any other page.
8. **Case data lives in three places.** There's the CMS, the hard-coded `serviceCases` in `data/servicePages.ts` (shown on /services and Software), and `DeliveredWorkCarousel` on home (with NovaCare, Harbour Bites and Apex Works, which have no case pages). `gradient`, `avatarColor` and `photoCaption` are still edited in the admin but are no longer shown anywhere.

Already built and reusable as is: navy `ProductHero` (`parent`, `facts`, `badge`, `tone`), `Statement` with `problem`/`answer`, `FAQ` and `ClosingCTA` with props, `ProcessTimeline`, `CountUp`, `Checklist`, `WorksTogether` (connector line), `Shot` / `shots.ts`, the spotlight and `scroll-rise` / `story-fill` / `statement-word` CSS.

---

## 2. Principles (same as products and services, plus two for case studies)

- One idea per section, and one motion that explains it. Nothing decorative moves.
- The resting state is the finished design. No-JS, reduced-motion and phone visitors get a complete static page.
- Pinned stories run only at `lg` and above, with motion allowed. Phones get stacked layouts.
- Gradient only on the hero, primary buttons and stat highlights. Navy for contrast bands.
- Sentence case, one name per action, no invented numbers. Anything unverified gets a `[TBC]` comment and a `TODO.md` entry.
- Server components by default, with client islands only for interaction.
- **Case studies are content, not pages.** The admin adds new ones, so there's no hand-built page per client. Instead, **one strong template whose sections appear only when their data exists**. A new case study with only a headline and a story still looks finished.
- **Never fake a real client.** No mock screens, logos, photos or quotes that could pass as the real thing. Visuals for a real client are either their real screenshots or a schematic that obviously isn't one (decision 1).

---

## 3. Skills used per step

| Skill | Used for |
|---|---|
| `frontend-design` | Art direction for the before/after visual, the listing ledger and the detail hero |
| `ui-ux-pro-max` | Layout, interaction and accessibility checks (filter chips, sticky summary, story nav) |
| `vercel-react-best-practices` | Server/client split, keeping the filter and the section nav as small islands |
| `supabase` + `supabase-postgres-best-practices` | The migration for the new case-study fields (if decision 2 = CMS) |
| `next-dev-loop` | Checking each page in the running app after every change |
| `web-design-guidelines` | Review pass on each finished page |
| `seo-audit` | Metadata, OG, `Article` / `BreadcrumbList` JSON-LD in phase 4 |

---

## 4. The plan

### Phase 0: shared foundations

**0.1 New case-study fields.** Each study needs a few structured facts the template can build on. All are optional, and the matching section hides when a field is empty:

| Field | Example (Emaar) | Drives |
|---|---|---|
| `builtWith` | `{ kind: "product", slug: "erp", label: "DocLink ERP" }` or `{ kind: "service", slug: "software", label: "Custom software" }` | Hero chip, "What we built" link, filter, CTA label, back-links from products and services |
| `modules` | Payroll, HR, approvals | "What we built" chips |
| `before` | `["spreadsheets", "WhatsApp approvals", "manual payslips"]` | Statement strike-through, before/after visual, listing ledger |
| `after` | "One payroll run, approved in the system" | Statement answer, ledger |
| `timeline` | `[{ label: "Kickoff", when: "Feb 2024" }, { label: "Go-live", when: "Mar 2024" }, { label: "Phase 2", when: "…" }]` | Project timeline |
| `teamSize` | "300 staff" | At-a-glance summary |

These live in the CMS (recommended, decision 2): a Supabase migration on `case_studies` (`built_with_kind`, `built_with_slug`, `modules text[]`, `before_items text[]`, `after_line`, `timeline jsonb`, `team_size`), plus mappers, `types.ts`, defaults and new `CaseStudyEditor` fields. I'll show you the migration before running it.

**0.2 Case visuals without faking screens.** A `BeforeAfter` component, server-rendered SVG/HTML. On the left, the "before" items as loose, slightly scattered tags (spreadsheet, chat, paper icons from lucide). On the right, one clean card: the `builtWith` product or "Custom system" with its modules. Lines converge from left to right. It's clearly a diagram, not a screenshot, so it's honest for a real client and it works for every future case without new art. `caseShotFor` keeps priority: once a real `case-<slug>.png` exists, it replaces the diagram on that study. The "Screenshot needed" placeholders go away from the case pages entirely.

**0.3 Navy heroes.** Listing and detail both move to `ProductHero tone="navy"`. Detail gets `parent={{ label: "Case studies" }}` for the breadcrumb, with `facts` = industry · location · launched.

**0.4 Copy pass**, in `lib/cms/caseStudyDefaults.ts` **and** the live rows via a new `scripts/cms/apply-case-study-copy.ts`. It's a dry run unless `--apply`, same as the product and service scripts, and I'll check with you before applying it:
- Listing: eyebrow "Case studies", headline "What we built, and what changed", sub "Four Sri Lankan businesses that moved off spreadsheets and onto software built for how they work."
- Headlines shortened to one idea, no "How X…" pattern on all four. For example, Emaar: "Payroll for 300 people, in 20 minutes [TBC]".
- Sentence case throughout, no em dashes in the section bodies, CTA "Book a consultation".
- SEO titles "Emaar case study: automated payroll for 300 staff" (one per study), with 120–155 character descriptions.
- Figures stay but keep their `[TBC]` until you confirm them (decision 3).

**0.5 One source of case data.** `/services` and Software render `ServiceCaseCards` from `getPublishedCaseStudySummaries()` filtered by `builtWith.kind === "service"` instead of the hard-coded `serviceCases`, so editing a case in the admin updates every page. `CaseStudyCard` on ERP and POS stays (it already reads the CMS).

**0.6 Cleanup.** Drop `gradient`, `avatarColor` and `photoCaption` from the editor form, but keep the columns, so nothing in the database is lost. `DeliveredWorkCarousel` on home (NovaCare, Harbour Bites and Apex Works have no case pages): ask you, not part of this redesign (decision 5).

---

### Phase 1: `/case-studies`, the proof, at a glance

| # | Section | Content | Motion |
|---|---|---|---|
| 1 | **Hero** (navy) | New headline and sub. Facts: "4 businesses [count from CMS]", "ERP, POS and custom builds", "Colombo and Kandy". Below, the client names as a quiet row (like home `ProofBand`), each a link to its story | Home `enter` sequence, names fill in one after another |
| 2 | **"Before and after" ledger** (signature) | One row per client: name + industry · **Before**: their old tools, struck through · **After**: what they run now (product chip or "Custom system") · the headline figure. Each row links to its story. It reads the whole portfolio in five seconds and says what each client bought | Rows sweep on hover (home `Services` rows). As each row reveals, its "before" items get struck through (the `Statement` strike) and the figure counts up. Static under reduced motion |
| 3 | **Filter** | Chips above the stories: All · DocLink ERP · DocLink POS · Custom software, with counts. Built as links (`?built=erp`) so it works without JS and is shareable. The chips only show once a group has 2+ stories. With 4 studies today, they show if decision 4 says so | Client island swaps the list without reload. The cards reflow with a short fade |
| 4 | **Featured story** | The lead study as the wide panel (as now), plus a two-line excerpt of its quote and the `BeforeAfter` visual (or real screen) | `scroll-zoom` on the visual, spotlight |
| 5 | **The rest** | Cards in the existing grid, each with a "Built on DocLink POS" / "Custom software" chip and its visual | `scroll-rise` stagger, `shot-lift` on hover |
| 6 | **"Not your industry?"** | A short band with two routes: "See which product fits" → `/products` chooser, "Tell us what you need built" → `/services`. It catches visitors who don't see themselves in the four stories | `WorksTogether` connector draw |
| 7 | **FAQ** | Can I speak to one of these clients? How long did these projects take? Did they move their old data across? Do you work outside Colombo? Answers `[TBC]` | Accordion |
| 8 | **ClosingCTA** | "Want results like these?" / "Tell us how you work today and we'll show you what changes." / Book a consultation | Same as home |

---

### Phase 2: `/case-studies/[id]`, one story, told properly

One template for all four (and future) studies. Every section below hides when its data is missing.

| # | Section | Content | Motion |
|---|---|---|---|
| 1 | **Hero** (navy) | Breadcrumb, headline, sub, facts (industry · location · launched). A "Built on DocLink ERP" chip that links to the product or service. On the stage: the real screen if it exists, else `BeforeAfter` | Stage opens on scroll (as products) |
| 2 | **Results** | The existing 4-stat band, kept | `CountUp` (existing) |
| 3 | **Statement beat** (signature) | Built from `before` / `after`: "Payroll in **spreadsheets**. Approvals on **WhatsApp**. Payslips by **hand**. **Now it's one run, approved in the system.**" Each client gets its own version of the homepage story, from data | Home `Statement`: the words fill in and the `before` items get struck through |
| 4 | **The story + at a glance** | Two columns at `lg`. Left: a sticky summary card (client, industry, team size, built with, modules, timeline span) and an "In this story" list of the section headings. Right: the existing reading rail with the CMS sections. Phones: the summary sits above the story, collapsed to one card | Existing `story-fill` rail. The "In this story" list highlights the section in view (small client island using `IntersectionObserver`, server-rendered list works without it) |
| 5 | **What we built** | The modules as chips, each linking to the ERP module explorer anchor or the service page, with a one-line "Built on DocLink ERP, set up for their approval flow" and a link to the product/service page. This connects proof to offer | Chips light up in a stagger (home `service-chip`) |
| 6 | **Project timeline** | `timeline` as a horizontal `ProcessTimeline`: kickoff → go-live → phase 2. It shows the "3 weeks" or "4 months" claim instead of just stating it | Line fill (existing) |
| 7 | **Quote** | Existing word-fill quote, kept. Initials avatar stays until there's a real photo | Existing `statement-word` |
| 8 | **Next story** | One wide card for the next study in sort order (wraps around), plus "All case studies" | Spotlight, `shot-lift` |
| 9 | **ClosingCTA** | The label follows `builtWith`. Product → "Book a demo" to the product's demo link. Service → "Get a quote" (matches those pages). Otherwise the listing CTA | Same as home |

---

### Phase 3: link the proof into the rest of the site

- **Products:** ERP and POS `CaseStudyCard` gain the `BeforeAfter` visual and the "Built on" chip. Doctor gets one if a study is ever tagged `doctor`.
- **Services:** `ServiceCaseCards` reads from the CMS (0.5), so GRID and A-Design figures come from one place.
- **Home:** `ProofBand` client links already point at `/case-studies/<slug>`. Check that all four resolve after the copy pass.
- **Admin:** `CaseStudyEditor` gets the new fields from 0.1, with a "Built with" select listing the products and services. Check `/admin/preview/case-studies` and `/admin/preview/case-studies/[slug]` after every phase.

---

### Phase 4: SEO, polish and QA

- **Metadata:** titles and 120–155 character descriptions (0.4), canonical URLs, an OG image per study (1200×630, navy, client name + headline figure + "Built on …", generated, no logos).
- **JSON-LD:** `Article` on each study (headline, datePublished from `date`, publisher = DocLink Technologies, `about` = the client as `Organization`, `mentions` = the product as `SoftwareApplication`). `BreadcrumbList` on detail pages and `FAQPage` on the listing FAQ. No `Review` or rating markup for the testimonials.
- **Sitemap:** confirm every published study is in it and unpublished ones aren't (`generateStaticParams` already filters).
- **Verification on every page:**
  - screenshots at 390 / 768 / 1440, with and without reduced motion
  - keyboard only (filter chips, "In this story" nav, FAQ), visible focus
  - no horizontal scroll at 375
  - a case study with only the required fields still looks finished (create a test one in the admin, then delete it)
  - `npm run lint` and `npm run build` clean
  - Lighthouse mobile ≥ 90 for performance and accessibility
  - home, product and service pages re-screenshotted to confirm nothing else changed
- **`TODO.md`:** every new `[TBC]` (timelines, team sizes, before/after lists, FAQ answers, rewritten headline figures), the four `case-*.png` screenshots to add, and the client permission question.

---

## 5. Order of work

One step at a time. Changes stay in the working tree for you to review, and I commit only when you ask:

1. 0.1 Migration, types, mappers, defaults and editor fields (migration shown to you first)
2. 0.2 `BeforeAfter` visual + `caseShotFor` fallback
3. 0.3–0.4 Navy heroes and the copy pass (defaults, then the live CMS after you OK the dry run)
4. 0.5–0.6 Single source for case cards, editor cleanup
5. Phase 1: `/case-studies`
6. Phase 2: `/case-studies/[id]`
7. Phase 3: cross-links
8. Phase 4: SEO and QA sweep

Heaviest: 0.1 (it touches the DB, the mappers and the admin), the ledger in phase 1 and the sticky summary + section nav in phase 2.

---

## 6. Decisions needed before starting

1. **Case visuals:** the `BeforeAfter` diagram until you send real screenshots (recommended: honest for real clients), mock screens built from your description of each system, or no visual at all?
2. **Where the new fields live:** CMS columns with a migration (recommended, because new case studies are added from the admin) or a code file `data/caseStudyPages.ts` like services (faster, but new studies won't get the new sections without a code change)?
3. **Figures and named quotes:** keep them showing with `[TBC]` while you check with each client, or hide everything unconfirmed until then? For real named people, I'd confirm before launch.
4. **Filter chips:** show them now with 4 studies (2 custom, 1 ERP, 1 POS), or only once there are 6+?
5. **Home `DeliveredWorkCarousel`:** NovaCare, Harbour Bites and Apex Works have no case pages and use stock photos. Leave it for now, or remove/replace it with the CMS studies as part of this work?
6. **Client permission:** are you allowed to name all four clients and their staff publicly? This is already open in `TODO.md`.
