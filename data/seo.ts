// Search titles, descriptions and change dates for every public page, in one place.
//
// Rules (checked in development by lib/seo/check.ts, and by scripts/seo-audit.mjs):
// - title: at most 60 characters, with the page's main keyword, ending "| DocLink"
// - description: 140 to 155 characters, with the page's keyword, one per page
//
// Product, service and case-study pages are edited in the CMS: the values here are
// the defaults the CMS starts from (lib/cms/defaults.ts, serviceDefaults.ts), copied
// into the live rows by scripts/cms/apply-seo.ts.

export type PageSeo = {
  title: string;
  description: string;
  /**
   * Last time the page's own code or copy changed (YYYY-MM-DD). Used as the sitemap's
   * lastmod; CMS pages use the later of this and the CMS row's updated_at.
   * Bump it when you change what the page says.
   */
  updated: string;
};

export const pageSeo = {
  home: {
    title: "ERP, POS & Custom Software Sri Lanka | DocLink Technologies",
    description:
      "ERP, POS and custom software for Sri Lankan businesses. Replace Excel and paper. First working version in 1 to 2 weeks. Book a free demo today.",
    updated: "2026-12-08",
  },
  products: {
    title: "ERP, POS & Doctor App Software in Sri Lanka | DocLink",
    description:
      "ERP software, a POS system and a Doctor App for Sri Lankan businesses moving off paper, Excel and WhatsApp. Compare them and see which one fits yours.",
    updated: "2026-12-08",
  },
  erp: {
    title: "ERP Software Sri Lanka — Accounting, HR & Payroll | DocLink",
    description:
      "ERP software for Sri Lankan businesses: accounting, inventory, CRM, HR and payroll with EPF and ETF in one system, with LKR invoicing. Book a free demo.",
    updated: "2026-12-08",
  },
  pos: {
    title: "POS System Sri Lanka — Live Stock Across Branches | DocLink",
    description:
      "POS system for Sri Lankan shops and restaurants: barcode billing, card and LankaQR payments, live stock across branches and end-of-day reports. Free demo.",
    updated: "2026-12-08",
  },
  doctor: {
    title: "Doctor App for Clinics in Sri Lanka | DocLink",
    description:
      "Doctor app for clinics in Sri Lanka: patient records, appointments and prescriptions on your phone, from the clinic to the ward round. Book a free demo.",
    updated: "2026-12-08",
  },
  services: {
    title: "Software, Web & Mobile App Development Sri Lanka | DocLink",
    description:
      "Custom software, websites and mobile apps built in Sri Lanka by DocLink. Scoped around how you work, priced in writing, with working software every week.",
    updated: "2026-12-08",
  },
  software: {
    title: "Custom Software Development Sri Lanka | DocLink",
    description:
      "Custom software development in Sri Lanka: workflows, approvals, roles and integrations built around how your team works. First version in 1 to 2 weeks.",
    updated: "2026-12-08",
  },
  web: {
    title: "Website Development Sri Lanka — Get Enquiries | DocLink",
    description:
      "Website development in Sri Lanka: fast on phones, set up for Google and built around one clear next step for every visitor. Live in 1 to 4 weeks.",
    updated: "2026-12-08",
  },
  mobile: {
    title: "Mobile App Development Sri Lanka — iOS & Android | DocLink",
    description:
      "Mobile app development in Sri Lanka: one app for iPhone and Android, offline-first for field teams, published to both stores and kept up to date for you.",
    updated: "2026-12-08",
  },
  caseStudies: {
    title: "Case Studies — Software Projects in Sri Lanka | DocLink",
    description:
      "How Sri Lankan businesses replaced spreadsheets with DocLink ERP, POS and custom software: what we built for each client and the numbers that changed.",
    updated: "2026-12-08",
  },
  about: {
    title: "About DocLink — Software Company in Colombo Since 2019",
    description:
      "DocLink Technologies is a software company in Colombo building ERP, POS and custom software for Sri Lankan businesses since 2019. Meet the team behind it.",
    updated: "2026-12-08",
  },
  contact: {
    title: "Contact DocLink — Book a Free Demo or Get a Quote",
    description:
      "Book a free demo of DocLink ERP, POS or the Doctor App, or get a quote for custom software from our team in Colombo. Tell us how you work today.",
    updated: "2026-12-08",
  },
  demo: {
    title: "Book a Free Demo — ERP & POS Software Sri Lanka | DocLink",
    description:
      "Book a free demo of DocLink ERP or POS. Tell us how your business runs today and we'll show you the system on your own workflow. No cost, no commitment.",
    updated: "2026-12-08",
  },
  lpErp: {
    title: "ERP Software for Sri Lankan Businesses | DocLink",
    description:
      "ERP software for Sri Lankan businesses: accounting, stock, HR and payroll with EPF and ETF in one system. First working version in 1 to 2 weeks. Free demo.",
    updated: "2026-12-08",
  },
  lpPos: {
    title: "POS System for Sri Lankan Shops & Restaurants | DocLink",
    description:
      "POS system for Sri Lankan shops and restaurants: barcode billing, LankaQR and card payments, live stock across every branch. Book a free demo today.",
    updated: "2026-12-08",
  },
} satisfies Record<string, PageSeo>;

/**
 * Google Ads landing pages (/lp/erp, /lp/pos). The H1 must match the ad's headline word
 * for word: when an ad's headline changes, change it here too.
 */
export const adLandings = {
  erp: {
    headline: "ERP Software for Sri Lankan Businesses",
    sub: "Accounting, stock, HR and payroll with EPF and ETF in one system. First working version in 1 to 2 weeks.",
  },
  pos: {
    headline: "POS System for Sri Lankan Shops & Restaurants",
    sub: "Barcode billing, LankaQR and card payments, and live stock across every branch. End-of-day reports that write themselves.",
  },
} as const;

/** Share-card text (opengraph-image) per page: a kicker and a short headline */
export const ogCards = {
  home: { kicker: "ERP, POS & custom software", headline: "Run your business without the paper trail" },
  products: { kicker: "Products", headline: "ERP, POS and a Doctor App for Sri Lankan businesses" },
  erp: { kicker: "ERP software", headline: "ERP software for Sri Lanka: accounting, stock, HR and payroll" },
  pos: { kicker: "POS system", headline: "POS system for Sri Lankan shops, with live stock across branches" },
  doctor: { kicker: "Doctor App", headline: "Patient records, appointments and prescriptions on your phone" },
  services: { kicker: "Services", headline: "Custom software, websites and mobile apps, built in Sri Lanka" },
  software: { kicker: "Software development", headline: "Custom software built around how your team already works" },
  web: { kicker: "Web development", headline: "A website that brings in enquiries" },
  mobile: { kicker: "Mobile app development", headline: "One app for iPhone and Android, built to work offline" },
  caseStudies: { kicker: "Case studies", headline: "What we built, and what changed" },
  demo: { kicker: "Free demo", headline: "See DocLink ERP or POS running your workflow" },
} as const;
