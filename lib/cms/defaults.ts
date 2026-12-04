import type { ProductDocument, ProductListing, ProductSlug } from "./types";

export const DEFAULT_LISTING: ProductListing = {
  seoTitle: "Products",
  seoDescription:
    "DocLink ERP, POS and Doctor App: business software for Sri Lankan companies moving off paper, Excel and WhatsApp. See which one fits your business.",
  eyebrow: "Our products",
  headline: "Software for the way your business runs",
  subhead: "Three products for businesses that have outgrown spreadsheets. Pick the one that fits how you work.",
  cta: {
    headline: "Not sure which product fits?",
    sub: "Tell us how you work and we'll point you to the right one in 20 minutes.",
    buttonLabel: "Book a demo",
    href: "/contact",
  },
};

export const DEFAULT_PRODUCTS: Record<ProductSlug, ProductDocument> = {
  erp: {
    id: "00000000-0000-4000-8000-000000000001",
    slug: "erp",
    name: "ERP System",
    icon: "erp",
    navBenefit: "Run every department from one screen",
    listingDesc: "All-in-one system for accounting, inventory, HR and payroll",
    listingCta: "See the ERP",
    listingBg: "from-blue-50 to-indigo-50/60",
    published: true,
    sortOrder: 1,
    seoTitle: "ERP System",
    seoDescription:
      "DocLink ERP puts accounting, inventory, CRM, HR and payroll in one system, with LKR invoicing and EPF/ETF payroll built in for Sri Lankan businesses.",
    eyebrow: "ERP System",
    headline: "Accounting, stock and payroll in one place",
    subhead: "One system for every department, so sales, stock, the books and payroll always agree.",
    primaryCtaLabel: "Book a demo",
    primaryCtaHref: "/contact",
    trustVariant: "default",
    relatedCaseStudyId: "emaar",
    cta: {
      headline: "See DocLink ERP running your workflow",
      sub: "Book a 20-minute demo and we'll walk through how your business would run on it.",
      buttonLabel: "Book a demo",
      href: "/contact",
    },
    moduleGroups: [
      {
        id: "00000000-0000-4000-8000-000000000010",
        label: "Sales & money",
        title: "From quote to cash to the books",
        intro: "From the first conversation with a customer to a closed invoice and a balanced ledger, all in one place.",
        columns: 4,
        sortOrder: 1,
        modules: [
          {
            id: "00000000-0000-4000-8000-000000000021",
            slug: "crm",
            icon: "crm",
            name: "CRM",
            benefit: "Never lose a lead",
            sortOrder: 1,
            detail: {
              id: "00000000-0000-4000-8000-000000000031",
              title: "CRM",
              sub: "Every lead, contact, and deal in one place.",
              blocks: [
                {
                  id: "00000000-0000-4000-8000-000000000041",
                  caption:
                    "See every client interaction at a glance: calls, emails and follow-up tasks, all linked to the same record. No more digging through inboxes.",
                  side: "left",
                  visualKey: "erp-crm-pipeline",
                  sortOrder: 1,
                },
                {
                  id: "00000000-0000-4000-8000-000000000042",
                  caption:
                    "Automated follow-up reminders so your sales team closes deals instead of trying to remember who they called last Tuesday.",
                  side: "right",
                  visualKey: "erp-crm-followups",
                  sortOrder: 2,
                },
              ],
            },
          },
          {
            id: "00000000-0000-4000-8000-000000000022",
            slug: "estimate-generation",
            icon: "estimate",
            name: "Estimate Generation",
            benefit: "Quote in minutes",
            sortOrder: 2,
            detail: null,
          },
          {
            id: "00000000-0000-4000-8000-000000000023",
            slug: "invoice-generation",
            icon: "invoice",
            name: "Invoice Generation",
            benefit: "Get paid faster",
            sortOrder: 3,
            detail: {
              id: "00000000-0000-4000-8000-000000000032",
              title: "Invoice Generation",
              sub: "From estimate to tax invoice in two clicks.",
              blocks: [
                {
                  id: "00000000-0000-4000-8000-000000000043",
                  caption:
                    "Convert an approved estimate to a tax-compliant invoice with one click. The system fills in client details, line items, tax, and bank info automatically.",
                  side: "left",
                  visualKey: "erp-invoice",
                  sortOrder: 1,
                },
              ],
            },
          },
          {
            id: "00000000-0000-4000-8000-000000000024",
            slug: "accounting",
            icon: "accounting",
            name: "Accounting",
            benefit: "Books close themselves",
            sortOrder: 4,
            detail: {
              id: "00000000-0000-4000-8000-000000000033",
              title: "Accounting",
              sub: "Real-time books, no month-end panic.",
              blocks: [
                {
                  id: "00000000-0000-4000-8000-000000000044",
                  caption:
                    "Every sale, purchase, and payroll run posts to the ledger automatically. Your accountant gets a live trial balance, not a month-end surprise.",
                  side: "left",
                  visualKey: "erp-accounting",
                  sortOrder: 1,
                },
              ],
            },
          },
        ],
      },
      {
        id: "00000000-0000-4000-8000-000000000011",
        label: "Operations",
        title: "Stock, stores and assets",
        intro: "Know what you have, where it is, and what needs reordering, without counting by hand.",
        columns: 3,
        sortOrder: 2,
        modules: [
          {
            id: "00000000-0000-4000-8000-000000000025",
            slug: "inventory-management",
            icon: "inventory",
            name: "Inventory Management",
            benefit: "Always know what you have",
            sortOrder: 1,
            detail: {
              id: "00000000-0000-4000-8000-000000000034",
              title: "Inventory Management",
              sub: "Know exactly what you have, where it is, and when it runs out.",
              blocks: [
                {
                  id: "00000000-0000-4000-8000-000000000045",
                  caption:
                    "Real-time stock levels across every location. Reorder alerts fire automatically when items fall below your set threshold, before your team notices they're out.",
                  side: "left",
                  visualKey: "erp-inventory",
                  sortOrder: 1,
                },
              ],
            },
          },
          {
            id: "00000000-0000-4000-8000-000000000026",
            slug: "stock-management",
            icon: "stock",
            name: "Stock Management",
            benefit: "Zero-variance counts",
            sortOrder: 2,
            detail: null,
          },
          {
            id: "00000000-0000-4000-8000-000000000027",
            slug: "rental-management",
            icon: "rental",
            name: "Rental Management",
            benefit: "Track assets in real time",
            sortOrder: 3,
            detail: null,
          },
        ],
      },
      {
        id: "00000000-0000-4000-8000-000000000012",
        label: "People",
        title: "Your team and payroll",
        intro: "Employee records, leave tracking, and payroll calculated automatically every month.",
        columns: 2,
        sortOrder: 3,
        modules: [
          {
            id: "00000000-0000-4000-8000-000000000028",
            slug: "hr-management",
            icon: "hr",
            name: "HR Management",
            benefit: "One file per employee",
            sortOrder: 1,
            detail: null,
          },
          {
            id: "00000000-0000-4000-8000-000000000029",
            slug: "payroll-management",
            icon: "payroll",
            name: "Payroll Management",
            benefit: "Pay day in one click",
            sortOrder: 2,
            detail: {
              id: "00000000-0000-4000-8000-000000000035",
              title: "Payroll Management",
              sub: "Run payroll for your entire team in under five minutes.",
              blocks: [
                {
                  id: "00000000-0000-4000-8000-000000000046",
                  caption:
                    "Set up employee pay structures once. Every month, the system calculates EPF, ETF, and tax deductions automatically and generates a payslip for each employee.",
                  side: "left",
                  visualKey: "erp-payroll",
                  sortOrder: 1,
                },
              ],
            },
          },
        ],
      },
    ],
    features: [],
  },
  pos: {
    id: "00000000-0000-4000-8000-000000000002",
    slug: "pos",
    name: "POS System",
    icon: "pos",
    navBenefit: "Faster billing, smarter inventory",
    listingDesc: "Smart sales and inventory for retail and restaurants",
    listingCta: "See the POS",
    listingBg: "from-sky-50 to-blue-50/60",
    published: true,
    sortOrder: 2,
    seoTitle: "POS System",
    seoDescription:
      "DocLink POS: barcode billing, card and LankaQR payments, live stock across every branch and end-of-day reports that write themselves.",
    eyebrow: "POS System",
    headline: "Bill fast, close the day in minutes",
    subhead: "Barcode billing, live stock across branches and end-of-day reports that write themselves.",
    primaryCtaLabel: "Book a demo",
    primaryCtaHref: "/contact",
    trustVariant: "default",
    relatedCaseStudyId: "street82",
    cta: {
      headline: "See DocLink POS at your counter",
      sub: "Book a demo and we'll load your own products so you can see a real sale go through.",
      buttonLabel: "Book a demo",
      href: "/contact",
    },
    moduleGroups: [],
    features: [
      {
        id: "00000000-0000-4000-8000-000000000051",
        label: "Sales and checkout",
        title: "Bill in under 10 seconds, every time.",
        body: "Search products by name or barcode, add them to the cart, and charge the customer by card, cash or QR. The receipt prints automatically. No delays, no errors.",
        side: "left",
        visualKey: "pos-sales",
        sortOrder: 1,
      },
      {
        id: "00000000-0000-4000-8000-000000000052",
        label: "Live stock",
        title: "Stock updates the moment you sell.",
        body: "Every sale deducts from stock in real time across every branch. No separate stock-count step, no end-of-day reconciliation. Out-of-stock items go grey automatically.",
        side: "right",
        visualKey: "pos-inventory",
        sortOrder: 2,
      },
      {
        id: "00000000-0000-4000-8000-000000000053",
        label: "Branches",
        title: "Run three branches like they're one.",
        body: "Every cashier in every branch shares the same product catalog and pricing. Transfers between branches are logged and visible to the head office in real time.",
        side: "left",
        visualKey: "pos-branches",
        sortOrder: 3,
      },
      {
        id: "00000000-0000-4000-8000-000000000054",
        label: "End of day",
        title: "Close the day in two minutes, not two hours.",
        body: "The system generates your Z-report, cash variance, and sales-by-category breakdown at shift end. Export to PDF for your accountant or push directly to the ERP ledger.",
        side: "right",
        visualKey: "pos-eod",
        sortOrder: 4,
      },
    ],
  },
  doctor: {
    id: "00000000-0000-4000-8000-000000000003",
    slug: "doctor",
    name: "Doctor App",
    icon: "doctor",
    navBenefit: "Your practice in your pocket",
    listingDesc: "Mobile practice management for clinicians",
    listingCta: "See the Doctor App",
    listingBg: "from-slate-50 to-blue-50/40",
    published: true,
    sortOrder: 3,
    seoTitle: "Doctor App",
    seoDescription:
      "DocLink Doctor App puts patient records, appointments and prescriptions on your phone, built for clinics, private practice and ward rounds.",
    eyebrow: "Doctor App",
    headline: "Your practice, in your pocket",
    subhead: "Patient records, appointments and prescriptions on your phone, from the clinic to the ward round.",
    primaryCtaLabel: "Book a demo",
    primaryCtaHref: "/contact",
    trustVariant: "security",
    relatedCaseStudyId: null,
    cta: {
      headline: "See it running on your own phone",
      sub: "Book a demo and we'll walk you through a real patient visit, start to finish.",
      buttonLabel: "Book a demo",
      href: "/contact",
    },
    moduleGroups: [],
    features: [
      {
        id: "00000000-0000-4000-8000-000000000061",
        label: "Patient records",
        title: "Every patient. Every visit. One tap away.",
        body: "Complete medical histories, allergies, diagnoses, vitals, and visit notes are stored securely per patient. No paper files to lose, no illegible handwriting to decipher.",
        side: "left",
        visualKey: "doctor-records",
        sortOrder: 1,
      },
      {
        id: "00000000-0000-4000-8000-000000000062",
        label: "Appointments",
        title: "A fully booked calendar, managed in seconds.",
        body: "Set your availability once. Patients or staff book appointments into open slots. No phone tag, no double-booking. Reminders fire automatically the night before.",
        side: "right",
        visualKey: "doctor-appointments",
        sortOrder: 2,
      },
      {
        id: "00000000-0000-4000-8000-000000000063",
        label: "Prescriptions",
        title: "Write a prescription in under a minute.",
        body: "Search your drug formulary, set dosage and duration, and sign digitally. The patient gets the prescription on their phone, so there are no lost slips.",
        side: "left",
        visualKey: "doctor-prescriptions",
        sortOrder: 3,
      },
      {
        id: "00000000-0000-4000-8000-000000000064",
        label: "Built for the ward",
        title: "Designed to be used on a ward round.",
        body: "Large touch targets, offline mode when the wifi drops, and a layout that works with one hand. It feels like a consumer app because your time on the ward is too valuable for clunky software.",
        side: "right",
        visualKey: "doctor-ward",
        sortOrder: 4,
      },
    ],
  },
};

export function defaultProduct(slug: ProductSlug): ProductDocument {
  return structuredClone(DEFAULT_PRODUCTS[slug]);
}

export function defaultListing(): ProductListing {
  return structuredClone(DEFAULT_LISTING);
}

export function defaultProductSummaries() {
  return (Object.values(DEFAULT_PRODUCTS) as ProductDocument[])
    .slice()
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((product) => ({
      id: product.id,
      slug: product.slug,
      name: product.name,
      icon: product.icon,
      navBenefit: product.navBenefit,
      listingDesc: product.listingDesc,
      listingCta: product.listingCta,
      listingBg: product.listingBg,
      published: product.published,
      sortOrder: product.sortOrder,
      updatedAt: product.updatedAt,
    }));
}
