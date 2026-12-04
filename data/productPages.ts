import type { FaqItem } from "@/components/home/FAQ";
import type { ProductSlug } from "@/lib/cms/types";

/*
  Product-page content that isn't in the CMS yet: hero facts, the "which one fits"
  chooser, the comparison table, FAQs and each page's signature section.
  Headlines, features and modules still come from the CMS (lib/cms).

  [TBC] Anything a customer could hold us to is unverified until confirmed
  (see TODO.md, "Product pages"): hardware, platforms, timelines, hosting and
  data-protection points, and every FAQ answer.
*/

/** One name for the product-page action, everywhere on these pages */
export const demoCta = { label: "Book a demo", href: "/contact" };

export type ProductPageExtras = {
  /** Three short facts under the hero actions */
  facts: string[];
  /** The chooser: who it's for, in the visitor's words */
  audience: string;
  /** The chooser panel's three points */
  points: string[];
  faq: FaqItem[];
};

export const productExtras: Record<ProductSlug, ProductPageExtras> = {
  erp: {
    facts: ["9 modules, one set of books", "LKR invoicing, EPF and ETF payroll", "Runs in your browser"],
    audience: "I run an office, warehouse or growing team",
    points: [
      "Quotes become invoices, and invoices post to the books on their own",
      "Stock levels across every location, with reorder alerts",
      "Payroll with EPF, ETF and payslips worked out every month",
    ],
    // [TBC] All answers unverified
    faq: [
      {
        q: "We run everything in Excel today. Can you move our data across?",
        a: "Yes. We import your customer list, item master, opening stock and opening balances from your spreadsheets as part of setup, so you start with your own data rather than an empty system.",
      },
      {
        q: "How long does it take to get running?",
        a: "It depends on how many modules you start with. Most businesses go live with sales, invoicing and inventory first and add payroll and HR after. You get a fixed timeline in your proposal.",
      },
      {
        q: "Do we have to use every module?",
        a: "No. Start with the modules you need now and switch on others later. Everything you add posts to the same books.",
      },
      {
        q: "Can we control who sees what?",
        a: "Yes. Each user gets a role, so a cashier, a stores manager and your accountant each see only the screens and figures their job needs.",
      },
      {
        q: "Will our team need training?",
        a: "We train each team on the screens they use, during setup, and stay on hand for the first weeks after go-live.",
      },
    ],
  },
  pos: {
    facts: ["Barcode, card and LankaQR", "Live stock across branches", "End of day in one click"],
    audience: "I run a shop, supermarket or restaurant",
    points: [
      "Scan, charge and print the receipt in a few seconds",
      "Every sale updates stock in every branch, as it happens",
      "The Z-report and cash count are ready when the shift ends",
    ],
    // [TBC] All answers unverified
    faq: [
      {
        q: "What hardware do we need?",
        a: "A counter PC or tablet, a barcode scanner and a receipt printer. We'll tell you whether your existing equipment works before you buy anything.",
      },
      {
        q: "What happens if the internet goes down?",
        a: "Billing carries on. Sales are kept on the register and sync to stock and reports once the connection is back.",
      },
      {
        q: "Can we run more than one branch?",
        a: "Yes. Every branch shares one catalogue and price list, and head office sees each branch's sales and stock as they happen.",
      },
      {
        q: "Can we load our existing product list?",
        a: "Yes. Send us your item list with barcodes and prices, in Excel or any export, and we load it during setup.",
      },
    ],
  },
  doctor: {
    facts: ["Works offline on the ward", "Built for one hand", "Records, bookings and prescriptions"],
    audience: "I run a clinic or a private practice",
    points: [
      "Every patient's history, allergies and visits, one tap away",
      "Bookings into open slots, with reminders the night before",
      "Prescriptions written and signed in under a minute",
    ],
    // [TBC] All answers unverified
    faq: [
      {
        q: "Which phones does it run on?",
        a: "iPhone and Android. Your records sync between your phone and the clinic, so your staff can book appointments while you see patients.",
      },
      {
        q: "Does it work without a signal?",
        a: "Yes. Notes you take on a ward round are saved on the phone and sync as soon as you're back online.",
      },
      {
        q: "Who can see patient records?",
        a: "Only the people you allow. Each staff member gets a role, and records are encrypted on the phone and on the server.",
      },
      {
        q: "Can we bring in our paper records?",
        a: "Yes. We can help you bring in your existing patient list, and you add history as each patient comes back in.",
      },
    ],
  },
};

/** /products: the comparison table. Columns follow the CMS product order. */
export const compareRows: { label: string; values: Record<ProductSlug, string> }[] = [
  {
    label: "Best for",
    values: {
      erp: "Offices, distributors, warehouses and growing teams",
      pos: "Shops, supermarkets and restaurants",
      doctor: "Doctors in private practice, clinics and on hospital wards",
    },
  },
  {
    label: "Replaces",
    values: {
      erp: "Separate spreadsheets for accounts, stock and payroll",
      pos: "Handwritten bills, the cash book and stock sheets",
      doctor: "Paper patient files and the appointment book",
    },
  },
  {
    // [TBC] Platforms and hardware unverified
    label: "Runs on",
    values: {
      erp: "Any browser, on a desktop or laptop",
      pos: "A counter PC or tablet, with a barcode scanner and receipt printer",
      doctor: "Your phone, iPhone or Android",
    },
  },
  {
    label: "What's inside",
    values: {
      erp: "CRM, estimates, invoices, accounting, inventory, stock counts, rentals, HR and payroll",
      pos: "Billing, live stock, branches and end-of-day reports",
      doctor: "Patient records, appointments, prescriptions and ward rounds",
    },
  },
  {
    label: "Works with",
    values: {
      erp: "DocLink POS: shop sales post straight to the ledger",
      pos: "DocLink ERP: the day's takings post to the books",
      doctor: "Runs on its own",
    },
  },
];

// [TBC] All answers unverified
export const listingFaq: FaqItem[] = [
  {
    q: "Can we start with one product and add another later?",
    a: "Yes. Most businesses start with the product that fixes their biggest headache, then add another. POS and ERP share data, so adding one never means re-entering anything.",
  },
  {
    q: "Is it priced in rupees?",
    a: "Yes. Quotes are in LKR, fixed for the scope we agree, with no surprises at go-live.",
  },
  {
    q: "Can you move our existing data across?",
    a: "Yes. We import your customers, items, stock and opening balances from your spreadsheets or old system as part of setup.",
  },
  {
    q: "Do you support us after go-live?",
    a: "Yes. Support is local, in Colombo, and we stay close for the first weeks while your team settles in.",
  },
  {
    q: "None of these quite fits. Can you build something?",
    a: "Yes. Custom software is our core work: we design and build systems around the way your business already runs.",
  },
];

/* ── ERP ──────────────────────────────────────────────────────────── */

/** The ERP's statement beat: the old tools are struck through as it scrolls */
export const erpStatement = {
  problem: "Quotes in ~Word~. Invoices in ~Excel~. Payroll on a ~calculator~.",
  answer: "DocLink ERP keeps all of it in one set of books.",
};

/**
 * One job through the ERP, start to finish. A real sequence, so it's numbered.
 * Each step restates what the CMS module write-ups already say.
 */
export const erpFlow = {
  headline: "One job, start to finish",
  sub: "Nothing is typed in twice. Each step picks up where the last one left off.",
  steps: [
    { id: "estimate", title: "Estimate", sub: "Quote the customer from the CRM record, with your own items and prices.", sortOrder: 1 },
    { id: "invoice", title: "Invoice", sub: "The approved estimate becomes a tax invoice in one click, with client, tax and bank details filled in.", sortOrder: 2 },
    { id: "ledger", title: "Books", sub: "The invoice posts to the ledger on its own, and the stock it sold comes off the count.", sortOrder: 3 },
    { id: "payroll", title: "Payroll", sub: "At month end, salaries, EPF, ETF and payslips are worked out from the same records.", sortOrder: 4 },
  ],
};

/* ── Doctor App ───────────────────────────────────────────────────── */

/**
 * [TBC] Patient-data protection. Every point here is a claim about medical data:
 * confirm each one before launch, or remove it (see TODO.md).
 */
export const doctorDataPoints = [
  {
    icon: "lock",
    title: "Only the people you allow",
    body: "Each doctor, nurse and receptionist gets a role. Reception books appointments; only clinicians open the record.",
  },
  {
    icon: "encrypt",
    title: "Encrypted, on the phone and the server",
    body: "Records are encrypted where they're stored and on the way between your phone and the clinic.",
  },
  {
    icon: "hosting",
    title: "A lost phone isn't a lost record",
    body: "Everything is backed up to the server, and a lost phone can be signed out remotely.",
  },
];
