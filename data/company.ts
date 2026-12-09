// Single source of truth for company facts shown across the site.
// Update numbers here — every page reads from this file, so they stay consistent.

// The address search engines should index: canonical links, sitemap, robots and schema
// all use it. www is the live host (doclinkcare.com redirects to it), so this must
// include www, or every canonical would point at a redirect. Deliberately not read from
// an environment variable: a stale NEXT_PUBLIC_SITE_URL on Vercel can't break it.
export const SITE_URL = "https://www.doclinkcare.com";

export const company = {
  name: "DocLink Technologies",
  legalName: "DocLink Technologies (Pvt) Ltd",
  founded: 2019,
  email: "doclink308@gmail.com",
  phone: "+94 76 567 2814",
  phoneHref: "tel:+94765672814",
  address: {
    street: "42 Bauddhaloka Mawatha",
    city: "Colombo 07",
    country: "Sri Lanka",
  },
  // [TBC] Set to true once the street address is confirmed (see TODO.md). Until then the
  // address stays out of the structured data and there is no LocalBusiness schema.
  addressConfirmed: false,
  mapsUrl: "https://maps.google.com/?q=Bauddhaloka+Mawatha+Colombo+7",
  directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=Bauddhaloka+Mawatha+Colombo+7",
  // [TBC] Office hours and reply time are unverified (see TODO.md)
  hours: "Monday to Friday, 9am to 6pm",
  responseTime: "within one working day",
  // [TBC] WhatsApp number, digits only with country code (e.g. "94771234567").
  // Empty: the WhatsApp option stays hidden everywhere.
  whatsapp: "",
  // [TBC] Links render only once a real URL is filled in (see TODO.md)
  social: [
    { name: "LinkedIn", href: "" },
    { name: "Facebook", href: "" },
    { name: "X", href: "" },
  ],
  legal: [
    { name: "Privacy policy", href: "" },
    { name: "Terms of service", href: "" },
  ],
  description:
    "ERP, POS, and custom software that replaces the spreadsheets — built in Sri Lanka for growing businesses.",
} as const;

/**
 * How we got here, for the About timeline. A milestone without a year still shows,
 * just without the date. [TBC] Every year except founding is unconfirmed (see TODO.md):
 * fill them in as they're confirmed.
 */
export const milestones: { year?: string; title: string; sub: string; href?: string }[] = [
  { year: String(company.founded), title: "Founded in Colombo", sub: "DocLink Technologies opens in Colombo, building software for local businesses." },
  { title: "First client system", sub: "A custom build for a business that had outgrown its spreadsheets.", href: "/services/software" },
  { title: "DocLink ERP", sub: "Payroll, stock, approvals and accounts in one system.", href: "/products/erp" },
  { title: "DocLink POS", sub: "Billing and stock for shops and restaurants.", href: "/products/pos" },
  { title: "Doctor App", sub: "Appointments and patient records on a phone.", href: "/products/doctor" },
  { year: "Today", title: "20+ projects delivered", sub: "Products and custom builds, run by the team that made them.", href: "/case-studies" },
];

// `verified`: true once Thari confirms the figure (8 Dec 2026: projects, clients, countries). Only verified figures count up.
export const companyStats = {
  projects: { value: "20+", label: "Projects delivered", verified: true },
  clients: { value: "10+", label: "Clients", verified: true },
  countries: { value: "2", label: "Countries", verified: true },
  years: { value: `${new Date().getFullYear() - company.founded}+`, label: "Years building software" },
  uptime: { value: "99.9%", label: "Uptime on hosted platforms" },
} as const;
