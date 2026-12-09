import { CASE_STUDY_VISUAL_KEY_LABELS, SERVICE_VISUAL_KEY_LABELS, VISUAL_KEY_LABELS } from "@/lib/cms/visuals";

export type ShotSpec = {
  label: string;
  /** Where the file goes, shown on the placeholder until it exists */
  path: string;
  /** Public URL, set only once the file exists */
  src?: string;
  /** Address shown in the browser frame around a desktop shot */
  url?: string;
  phone?: boolean;
  /** A designed example of client work for a fictional business: shown with an "Example" tag */
  example?: boolean;
};

const labels: Record<string, string> = { ...VISUAL_KEY_LABELS, ...SERVICE_VISUAL_KEY_LABELS };

/**
 * Screens that exist in public/screens. Kept as a list rather than checked on disk because
 * client components import this file too. Add a name here when you add its PNG.
 * Today these are designed mock-ups with sample data (scripts/build-mock-screens.sh);
 * overwrite a PNG with a real screenshot of the same name and proportions to swap it.
 */
const AVAILABLE = new Set([
  "erp-hero",
  "erp-crm-pipeline",
  "erp-crm-followups",
  "erp-invoice",
  "erp-accounting",
  "erp-inventory",
  "erp-payroll",
  "pos-hero",
  "pos-sales",
  "pos-inventory",
  "pos-branches",
  "pos-eod",
  "doctor-hero",
  "doctor-records",
  "doctor-appointments",
  "doctor-prescriptions",
  "doctor-ward",
  // Service pages: examples of client work for fictional businesses (tagged "Example" on the site)
  "software-hero",
  "software-workflow",
  "software-rbac",
  "software-integrations",
  "software-support",
  "software-security",
  "web-hero",
  "web-seo",
  "web-cwv",
  "web-conversion",
  "web-responsive",
  "mobile-hero",
  "mobile-ui",
  "mobile-offline",
  "mobile-cross-platform",
  "mobile-app-stores",
  // Case studies: real screenshots only, never mock-ups of a real client's system.
  // Add "case-<slug>" here with its PNG and it replaces that study's before/after diagram.
]);

/** Address in the browser frame for each desktop mock screen */
const urls: Record<string, string> = {
  "erp-hero": "erp.doclinkcare.com/dashboard",
  "erp-crm-pipeline": "erp.doclinkcare.com/crm/pipeline",
  "erp-crm-followups": "erp.doclinkcare.com/crm/contacts",
  "erp-invoice": "erp.doclinkcare.com/invoices",
  "erp-accounting": "erp.doclinkcare.com/accounting/trial-balance",
  "erp-inventory": "erp.doclinkcare.com/inventory/levels",
  "erp-payroll": "erp.doclinkcare.com/payroll",
  "pos-hero": "pos.doclinkcare.com/register",
  "pos-sales": "pos.doclinkcare.com/register",
  "pos-inventory": "pos.doclinkcare.com/stock",
  "pos-branches": "pos.doclinkcare.com/branches",
  "pos-eod": "pos.doclinkcare.com/end-of-day",
  // Example client work: .example addresses, so none can be a real site
  "software-hero": "ops.ceylonfreight.example",
  "software-workflow": "ops.ceylonfreight.example/workflows",
  "software-rbac": "ops.ceylonfreight.example/roles",
  "software-integrations": "ops.ceylonfreight.example/integrations",
  "software-support": "ops.ceylonfreight.example/releases",
  "software-security": "ops.ceylonfreight.example/audit-log",
  "web-hero": "lakeviewdental.example",
  "web-seo": "search.example",
  "web-cwv": "lakeviewdental.example/speed-report",
  "web-conversion": "lakeviewdental.example/analytics",
  "mobile-app-stores": "coolair.example/releases",
  // web-responsive and mobile-cross-platform are device line-ups, not browser screens: no frame
};

/**
 * Alt text per screen: what the screen shows, in plain words (it is a mock-up with sample
 * data, see scripts/mock-screens). Used once the file exists; the placeholder keeps the
 * short label. Update a line when you replace its PNG with a real screenshot.
 */
const ALTS: Record<string, string> = {
  "erp-hero": "DocLink ERP dashboard with revenue this month, outstanding invoices, stock value and the next payroll run",
  "erp-crm-pipeline": "DocLink ERP CRM pipeline with sales deals in columns by stage",
  "erp-crm-followups": "DocLink ERP CRM contact with a timeline of calls, emails and follow-ups",
  "erp-invoice": "DocLink ERP invoice in Sri Lankan rupees, ready to send to a customer",
  "erp-accounting": "DocLink ERP trial balance in LKR, with debits and credits balanced and updated live",
  "erp-inventory": "DocLink ERP stock levels by item, with items below reorder level flagged",
  "erp-payroll": "DocLink ERP monthly payroll with EPF, ETF and APIT calculated and payslips ready",
  "pos-hero": "DocLink POS checkout screen with the items on the bill and the total to pay",
  "pos-sales": "DocLink POS adding an item to the bill with a barcode scan",
  "pos-inventory": "DocLink POS live stock across branches, updated with every sale",
  "pos-branches": "DocLink POS branch overview comparing today's sales at each branch",
  "pos-eod": "DocLink POS end-of-day Z-report with the day's sales and payments",
  "doctor-hero": "DocLink Doctor App home screen with the doctor's day at a glance",
  "doctor-records": "DocLink Doctor App patient record with allergies, conditions, today's vitals and current medication",
  "doctor-appointments": "DocLink Doctor App clinic appointments for the evening, with booked and open slots",
  "doctor-prescriptions": "DocLink Doctor App new prescription with medicines, doses and advice",
  "doctor-ward": "DocLink Doctor App ward round list of patients by bed, working offline",
  "software-hero": "Example custom operations system for a distributor: orders, deliveries, approvals waiting and low stock",
  "software-workflow": "Example custom system workflow designer with approval steps",
  "software-rbac": "Example custom system table of what each role can see and do",
  "software-integrations": "Example custom system integrations page with connected tools",
  "software-support": "Example custom system release notes listing new features and fixes",
  "software-security": "Example custom system audit log with daily backups, two-step sign-in and encryption status",
  "web-hero": "Example website for a dental clinic in Kandy with booking and WhatsApp buttons",
  "web-seo": "Example Google search results with the clinic website listed",
  "web-cwv": "Example Core Web Vitals report for the clinic website",
  "web-conversion": "Example website enquiries report for the last 30 days, from visits to bookings",
  "web-responsive": "Example clinic website shown on a laptop, a tablet and a phone",
  "mobile-hero": "Example field service app for an air-conditioning company listing today's jobs",
  "mobile-ui": "Example field service app job screen",
  "mobile-offline": "Example field service app working offline, with changes waiting to sync",
  "mobile-cross-platform": "Example field service app on an iPhone and an Android phone side by side",
  "mobile-app-stores": "Example app release tracker for the App Store and Google Play",
};

// Service screens show example client work, not DocLink's own products
const isExample = (name: string) => /^(software|web|mobile)-/.test(name);

// Visual keys that are a single phone screen
const phoneKeys = (key: string) =>
  key.startsWith("doctor-") || key === "mobile-hero" || key === "mobile-ui" || key === "mobile-offline";

function spec(name: string, label: string, phone: boolean): ShotSpec {
  const has = AVAILABLE.has(name);
  const example = isExample(name);
  return {
    label: has && ALTS[name] ? ALTS[name] : example ? `${label} (example)` : label,
    path: `public/screens/${name}.png`,
    src: has ? `/screens/${name}.png` : undefined,
    url: has && !phone ? urls[name] : undefined,
    phone,
    example: has && example,
  };
}

/**
 * Screenshot slot for a CMS visual key (products and services). Shows the screen when it
 * exists, otherwise a labelled placeholder naming the file it needs (see TODO.md).
 */
export function shotForVisual(key: string): ShotSpec {
  const label = labels[key];
  return spec(key || "product", label ? `${label.replace(" — ", ": ")} screen` : "Product screen", phoneKeys(key));
}

/** Main screenshot for a product or service hero, and its row on the overview page */
export function heroShotFor(slug: string, name: string): ShotSpec {
  return spec(`${slug}-hero`, `${name}, main screen`, slug === "doctor" || slug === "mobile");
}

/** Screenshot of the system built for a case-study client, one per case study */
export function caseShotFor(slug: string, client: string): ShotSpec {
  const label = (CASE_STUDY_VISUAL_KEY_LABELS as Record<string, string>)[slug];
  return spec(`case-${slug}`, label ? `${label.replace(" — ", ": ")} screen` : `${client}, main screen`, false);
}
