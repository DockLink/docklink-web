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
  "erp-hero": "erp.doclink.lk/dashboard",
  "erp-crm-pipeline": "erp.doclink.lk/crm/pipeline",
  "erp-crm-followups": "erp.doclink.lk/crm/contacts",
  "erp-invoice": "erp.doclink.lk/invoices",
  "erp-accounting": "erp.doclink.lk/accounting/trial-balance",
  "erp-inventory": "erp.doclink.lk/inventory/levels",
  "erp-payroll": "erp.doclink.lk/payroll",
  "pos-hero": "pos.doclink.lk/register",
  "pos-sales": "pos.doclink.lk/register",
  "pos-inventory": "pos.doclink.lk/stock",
  "pos-branches": "pos.doclink.lk/branches",
  "pos-eod": "pos.doclink.lk/end-of-day",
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

// Service screens show example client work, not DocLink's own products
const isExample = (name: string) => /^(software|web|mobile)-/.test(name);

// Visual keys that are a single phone screen
const phoneKeys = (key: string) =>
  key.startsWith("doctor-") || key === "mobile-hero" || key === "mobile-ui" || key === "mobile-offline";

function spec(name: string, label: string, phone: boolean): ShotSpec {
  const has = AVAILABLE.has(name);
  const example = isExample(name);
  return {
    label: example ? `${label} (example)` : label,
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
