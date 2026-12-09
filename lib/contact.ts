// Contact context: why a visitor came to /contact, carried in the link.
// Shared by the pages that link in (contactHref), the contact page (contactContext),
// the form and the API (the allow-lists), so the three never drift apart.

export const PRODUCT_CHOICES = ["erp", "pos", "doctor"] as const;
export const SERVICE_CHOICES = ["software", "web", "mobile"] as const;

export type ProductChoice = (typeof PRODUCT_CHOICES)[number];
export type ServiceChoice = (typeof SERVICE_CHOICES)[number];
/** What the visitor wants: one product, one kind of build, or "not sure" within a group */
export type Choice = ProductChoice | ServiceChoice | "unsure-product" | "unsure-custom";
export type Need = "products" | "custom";

export const CHOICE_LABELS: Record<Choice, string> = {
  erp: "DocLink ERP",
  pos: "DocLink POS",
  doctor: "DocLink Doctor App",
  "unsure-product": "Not sure which product yet",
  software: "Custom software",
  web: "A website or web app",
  mobile: "A mobile app",
  "unsure-custom": "Not sure what to build yet",
};

export const START_OPTIONS = ["As soon as possible", "This quarter", "Just exploring"] as const;
export const TODAY_OPTIONS = ["Spreadsheets", "Paper", "Another system", "Nothing yet"] as const;

export const MESSAGE_MAX = 1000;

export function needFor(choice: Choice): Need {
  return (PRODUCT_CHOICES as readonly string[]).includes(choice) || choice === "unsure-product" ? "products" : "custom";
}

export function isChoice(value: unknown): value is Choice {
  return typeof value === "string" && value in CHOICE_LABELS;
}

type LinkContext = { product?: ProductChoice; service?: ServiceChoice; from?: string };

/** A /contact link that tells the contact page why the visitor came */
export function contactHref({ product, service, from }: LinkContext = {}) {
  const params = new URLSearchParams();
  if (product) params.set("product", product);
  else if (service) params.set("service", service);
  if (from) params.set("from", from);
  const query = params.toString();
  return query ? `/contact?${query}` : "/contact";
}

/**
 * Adds context to a CTA link only when it is the plain contact page. Links the admin
 * has pointed elsewhere (a booking page, a mailto:) are left exactly as they are.
 */
export function withContactContext(href: string, context: LinkContext) {
  return href === "/contact" ? contactHref(context) : href;
}

export type ContactContext = {
  /** Set when the link already says what the visitor wants: the form skips step 1 */
  choice: Choice | null;
  /** The page they came from, e.g. /case-studies/emaar */
  from: string;
  headline: string;
  sub: string;
  /** "Book my demo" / "Get my quote" / "Send" */
  submitLabel: string;
};

const DEFAULT_CONTEXT = {
  headline: "Tell us how you work today",
  sub: "A short call with our software team in Colombo to understand your business. No slides, no pressure.",
  submitLabel: "Send",
};

const HEADLINES: Record<ProductChoice | ServiceChoice, string> = {
  erp: "Book a DocLink ERP demo",
  pos: "Book a DocLink POS demo",
  doctor: "Book a Doctor App demo",
  software: "Get a quote for custom software",
  web: "Get a quote for your website",
  mobile: "Get a quote for your app",
};

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

/** A same-site path only: anything else is dropped */
export function cleanFrom(value: unknown) {
  return typeof value === "string" && /^\/[a-z0-9\-/]{0,80}$/i.test(value) ? value : "";
}

/** Reads ?product= / ?service= / ?from= into what the contact page shows. Unknown values fall back to the default. */
export function contactContext(params: Record<string, string | string[] | undefined>): ContactContext {
  const product = first(params.product);
  const service = first(params.service);
  const from = cleanFrom(first(params.from));

  if (product && (PRODUCT_CHOICES as readonly string[]).includes(product)) {
    const choice = product as ProductChoice;
    return {
      choice,
      from,
      headline: HEADLINES[choice],
      sub: "We'll walk through it with your own workflow in mind, not a slide deck.",
      submitLabel: "Book my demo",
    };
  }
  if (service && (SERVICE_CHOICES as readonly string[]).includes(service)) {
    const choice = service as ServiceChoice;
    return {
      choice,
      from,
      headline: HEADLINES[choice],
      sub: "Tell us what it needs to do. We'll come back with questions, then a fixed quote.",
      submitLabel: "Get my quote",
    };
  }
  return { choice: null, from, ...DEFAULT_CONTEXT };
}
