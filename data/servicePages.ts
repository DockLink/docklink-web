import type { FaqItem } from "@/components/home/FAQ";
import type { ServiceProcessStep, ServiceSlug } from "@/lib/cms/types";

/*
  Service-page content that isn't in the CMS yet: hero facts, the "product or
  custom?" fork, each page's signature section, "what's included" lists and FAQs.
  Headlines, features and process steps still come from the CMS (lib/cms).

  [TBC] Anything a customer could hold us to is unverified until confirmed
  (see TODO.md, "Service pages"): pricing model, code ownership, timelines,
  hosting, what's included, security points and every FAQ answer.
  The /services stats (2–6 wks, 20+, 7+, 99.9%) were confirmed on 4 Dec 2026.
*/

/** One name for the service-page action, everywhere on these pages */
export const quoteCta = { label: "Get a quote", href: "/contact" };

/** Short names for links ("See web development") */
export const serviceShortName: Record<ServiceSlug, string> = {
  software: "software development",
  web: "web development",
  mobile: "mobile app development",
};

export type ServicePageExtras = {
  /** Three short facts under the hero actions */
  facts: string[];
  /** The listing panel's three points: what you walk away with */
  points: string[];
  faq: FaqItem[];
};

export const serviceExtras: Record<ServiceSlug, ServicePageExtras> = {
  software: {
    // [TBC] "MVP in 2 to 6 weeks" matches the confirmed listing stat; confirm it applies to every software project
    facts: ["Scoped to your workflow", "First version in 2 to 6 weeks", "Support after launch"],
    points: [
      "A system mapped from how your team already works",
      "Roles, approvals and integrations with the tools you use",
      "Updates and new features after launch",
    ],
    // [TBC] every answer
    faq: [
      {
        q: "Is it a fixed price?",
        a: "For a well-scoped project, yes. After discovery you get the scope, the price and the timeline in writing before any build starts. Larger systems are split into phases, each priced on its own.",
      },
      {
        q: "Who owns the code?",
        a: "You do. When the project is paid for, the code, the data and the hosting accounts are yours. We can keep running it for you, but you're never locked in.",
      },
      {
        q: "What if we need changes halfway through?",
        a: "You see working software every week, so changes come up early. Small ones fold into the build; bigger ones are scoped and priced before we start them, so there are no surprises on the invoice.",
      },
      {
        q: "What happens after launch?",
        a: "Every project has a warranty period for fixes. Most clients then move to a monthly support plan that covers updates, small improvements and help when something goes wrong.",
      },
      {
        q: "Can you take over a system someone else built?",
        a: "Often, yes. We start with a short review of the code and hosting, tell you honestly what shape it's in, and then quote for fixing, extending or replacing it.",
      },
    ],
  },
  web: {
    // [TBC] "Live in 2 to 6 weeks"
    facts: ["Built mobile-first", "Set up for Google from day one", "Live in 2 to 6 weeks"],
    points: [
      "A fast site that works on every phone",
      "Set up to be found on Google",
      "One clear next step on every page",
    ],
    // [TBC] every answer
    faq: [
      {
        q: "Can I edit the site myself?",
        a: "Yes. Pages, prices, photos and opening hours can be edited from a simple admin area, and we show your team how on launch day.",
      },
      {
        q: "Who hosts it, and what does that cost?",
        a: "We set up hosting in your name and tell you the yearly cost up front. For most business sites it's a small monthly amount, and the site stays fast without a pricey server.",
      },
      {
        q: "Do you register the domain?",
        a: "We can, in your company's name, or connect the one you already have. Either way the domain stays yours.",
      },
      {
        q: "Can you redesign our current site?",
        a: "Yes. We keep what works, move your existing content across, and set up redirects so you don't lose the Google rankings you already have.",
      },
    ],
  },
  mobile: {
    facts: ["iOS and Android from one codebase", "Works without a signal", "Published to both stores by us"],
    points: [
      "One app for iPhone and Android",
      "Keeps working when the signal drops",
      "Store listings and updates handled for you",
    ],
    // [TBC] every answer
    faq: [
      {
        q: "Flutter or fully native?",
        a: "Most business apps are built in Flutter: one codebase that runs natively on iPhone and Android. If your app needs something only a native build can do, we'll say so in the proposal.",
      },
      {
        q: "Who owns the store accounts?",
        a: "You do. The App Store and Google Play developer accounts are registered in your company's name, and we're added as developers.",
      },
      {
        q: "What does it cost to keep it in the stores?",
        a: "Apple and Google each charge a developer account fee, which we tell you up front. Keeping the app working on new phone software is covered by a monthly support plan.",
      },
      {
        q: "Can it really work offline?",
        a: "Yes, if offline use is part of the scope. Work is saved on the phone and sent when the signal returns. We plan what happens if two people change the same record, so nothing is lost.",
      },
    ],
  },
};

/* ── /services ────────────────────────────────────────────────────── */

export const listingFacts = ["Scope and price in writing", "Working software every week", "You own what we build"]; // [TBC]

/** The fork: one question, two honest answers */
export const fork = {
  title: "Ready-made product or custom build?",
  sub: "Not every business needs custom software. Here's how we'd tell.",
  product: {
    title: "One of our products",
    lead: "Faster to start and costs less up front.",
    points: [
      "You run a shop, restaurant, office or clinic that works much like others",
      "You want to be up and running in weeks",
      "Spreadsheets and paper are the main problem",
    ],
    link: { href: "/products", label: "See our products" },
  },
  custom: {
    title: "A custom build",
    lead: "Built around the way your business already works.",
    points: [
      "The way you work is part of what makes you different",
      "You need several systems to talk to each other",
      "Your customers or field team need their own app or site",
    ],
    link: { href: "#disciplines", label: "See what we build" },
  },
};

/** How every engagement runs. A real sequence, so it's numbered. [TBC] */
export const engagement = {
  headline: "How every project runs",
  sub: "The same five steps whether it's a website, an app or a whole business system.",
  steps: [
    { id: "call", title: "Discovery call", sub: "We learn how you work today and what has to change.", sortOrder: 1 },
    { id: "proposal", title: "Written proposal", sub: "Scope, price and timeline on paper before anything is built.", sortOrder: 2 },
    { id: "build", title: "Build", sub: "Working software to try every week, not a reveal at the end.", sortOrder: 3 },
    { id: "launch", title: "Launch", sub: "We go live with you and train your team on real data.", sortOrder: 4 },
    { id: "support", title: "Support", sub: "Fixes, updates and new features as the business grows.", sortOrder: 5 },
  ] satisfies ServiceProcessStep[],
  /** What the proposal puts in writing [TBC] */
  inWriting: [
    "Exactly what will be built",
    "A fixed price for that scope",
    "A delivery date for each phase",
    "Who owns the code, data and accounts: you",
  ],
};

/** "Built with", grouped by where it's used */
export const stackGroups = [
  { label: "Websites and web apps", items: ["Next.js", "React", "TypeScript", "Tailwind CSS"] },
  { label: "Mobile apps", items: ["Flutter", "React Native"] },
  { label: "Back end and cloud", items: ["Node.js", "PostgreSQL", "MongoDB", "AWS"] },
];

// [TBC] every answer
export const listingFaq: FaqItem[] = [
  {
    q: "How do you price a project?",
    a: "After a discovery call we send a written proposal with a fixed price for the agreed scope. Bigger systems are split into phases, each priced on its own, so you can stop or change direction between them.",
  },
  {
    q: "Who owns what you build?",
    a: "You do. Once it's paid for, the code, the data and the accounts (hosting, domain, app stores) are in your company's name.",
  },
  {
    q: "What does support cost after launch?",
    a: "Each project has a warranty period for fixes. After that, most clients choose a monthly plan sized to how much they expect to change. It's optional, and we quote it with the project.",
  },
  {
    q: "Can you work with the systems we already have?",
    a: "Usually, yes. We connect to accounting software, payment gateways, WhatsApp Business and most systems with an API. If something can't be connected, we'll tell you during discovery.",
  },
  {
    q: "Should we use one of your products instead?",
    a: "If a product fits, we'll say so. It's quicker and cheaper. Custom work makes sense when the way you work is what sets you apart, or when nothing ready-made fits.",
  },
];

/* ── Software ─────────────────────────────────────────────────────── */

export const softwareStatement = {
  problem: "Approvals on ~WhatsApp~. Stock in a ~notebook~. Reports by hand on a ~Friday~ night.",
  answer: "We build the one system that replaces them.",
};

/**
 * The signature: one purchase order, from the way it works today, to the
 * map made in discovery, to the screen we build. Roles and the LKR 50,000
 * limit are the example client's, not a rule we impose.
 */
export const processToSoftware = {
  headline: "From the way you work to the software you use",
  sub: "An example from a made-up distributor: how a purchase order gets approved, before and after.",
  stages: [
    {
      id: "today",
      title: "How it works today",
      body: "A photo of a quote on WhatsApp, a spreadsheet nobody trusts, and a manager chased in the corridor. Nobody knows what's waiting or who said yes.",
    },
    {
      id: "mapped",
      title: "Mapped in discovery",
      body: "We sit with the people who do the work and draw the real flow: who raises it, who approves what amount, and what happens if nobody answers.",
    },
    {
      id: "built",
      title: "Built into your system",
      body: "That map becomes the software. Every order follows the same steps, reminders go out on their own, and you can see what's waiting at a glance.",
    },
  ],
  /** The flow, as nodes: the same in the sketch and the clean map */
  nodes: [
    { id: "raise", title: "Staff member raises a PO", role: "Any department" },
    { id: "check", title: "Amount over LKR 50,000?", role: "Checked automatically" },
    { id: "head", title: "Department head", role: "Approves under LKR 50,000" },
    { id: "finance", title: "Finance manager", role: "Approves LKR 50,000 and over" },
    { id: "pay", title: "Payment released", role: "Supplier told on WhatsApp" },
  ],
  /** The mess it replaces, as notes scattered on the sketch */
  mess: ["Quote photo on WhatsApp", "PO_list_FINAL_v3.xlsx", "Ask Nimal if he signed?"],
};

/** Hub and spokes: what custom systems connect to. Names only, no vendor logos */
export const integrations = {
  headline: "Connects to what you already run",
  sub: "Your system sits in the middle and talks to the tools your team and customers already use.",
  hub: "Your system",
  spokes: ["Accounting software", "Payment gateways", "WhatsApp Business", "Google Workspace", "Courier and delivery", "Bank payment files"],
};

/* ── Web ──────────────────────────────────────────────────────────── */

/**
 * The signature: an example page, one job per section. `region` is where that
 * part sits on public/screens/web-hero.png, as [left, top, width, height] in %
 * (measured from scripts/mock-screens/services/web-hero.html).
 */
export const pageJobs = {
  headline: "Every part of the page has one job",
  sub: "An example site for a clinic in Kandy. Each section is there to move a visitor one step closer to booking.",
  jobs: [
    { id: "headline", region: [4.4, 28.3, 44.8, 14.4], title: "Say what and where", body: "The headline says what you do and where, in the words people type into Google." },
    { id: "action", region: [4.4, 56.3, 10.2, 6.8], title: "One main action", body: "One button that matters, in the same place on every page: book a visit." },
    { id: "whatsapp", region: [15.5, 56.3, 20.1, 6.8], title: "WhatsApp, one tap away", body: "Many people would rather message than fill in a form, so the button opens a chat." },
    { id: "proof", region: [4.4, 67.4, 44.8, 6.7], title: "Reasons to trust you", body: "Short facts a visitor can check, not a wall of adjectives." },
    { id: "times", region: [55.1, 60.7, 38.3, 13.3], title: "Show the next step", body: "Free times right on the page, so booking feels like one more tap rather than a chore." },
  ],
};

/** "What's included" on a website project [TBC] */
export const webIncluded = {
  included: [
    "Design for phone, tablet and desktop",
    "Set-up for Google: page titles, sitemap, business details",
    "Contact forms that reach your email or WhatsApp",
    "Visitor analytics, set up on launch day",
    "An admin area to edit pages yourself",
    "Hosting and domain set up in your name",
    "Training for your team",
  ],
  extra: ["Copywriting and photography", "Online payments and bookings systems", "More languages (Sinhala, Tamil)"],
};

/** Rough sizes for the timeline's scope bar [TBC] */
export const webScope = [
  { label: "Landing page", weeks: 2 },
  { label: "Business site, 5 to 8 pages", weeks: 4 },
  { label: "Full site with admin and booking", weeks: 6 },
];

/* ── Mobile ───────────────────────────────────────────────────────── */

/** The signature: a field app you can switch offline */
export const offlineDemo = {
  headline: "Try it: switch the signal off",
  sub: "A field app for an AC servicing company. Turn the signal off, finish a job, then turn it back on.",
  jobs: [
    { id: "j1", time: "8:30", title: "Service, 2 split units", place: "Nugegoda", done: true },
    { id: "j2", time: "10:00", title: "Not cooling, gas check", place: "High Level Rd", done: false },
    { id: "j3", time: "12:30", title: "New install, 18,000 BTU", place: "Rajagiriya", done: false },
  ],
};

/** "We handle the stores" [TBC] */
export const storeChecklist = [
  "Developer accounts registered in your company's name",
  "Store listings, screenshots and descriptions",
  "Privacy policy page and the stores' data forms",
  "Submitting for review, and answering the reviewers",
  "Testing on each new iOS and Android version",
];

/* ── Case studies shown on the service pages ─────────────────────── */

// [TBC] Case-study figures are unverified (see TODO.md). No screenshots: real client
// systems are shown only once real screenshots exist (decision, 4 Dec 2026).
export const serviceCases = [
  {
    id: "grid",
    client: "GRID",
    industry: "Technology",
    headline: "How GRID replaced 6 internal tools with one custom platform",
    stats: [
      { number: "6", label: "legacy tools replaced" },
      { number: "4 mo", label: "full delivery timeline" },
    ],
  },
  {
    id: "a-design",
    client: "A-Design",
    industry: "Interior design",
    headline: "How A-Design tracks every project, invoice and client in one place",
    stats: [
      { number: "100%", label: "projects tracked digitally" },
      { number: "LKR 0", label: "invoices lost since launch" },
    ],
  },
];
