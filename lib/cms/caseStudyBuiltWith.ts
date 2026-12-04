import type { CaseStudyBuiltWith } from "./types";

export type BuiltWithInfo = {
  kind: "product" | "service";
  /** Chip text, e.g. "Built on DocLink ERP" */
  chip: string;
  /** Name on its own, e.g. "DocLink ERP" / "Custom software" */
  name: string;
  href: string;
  /** Closing button on the case study: products sell a demo, services a quote */
  ctaLabel: string;
  /** Link from the case study to the product or service page */
  linkLabel: string;
};

const INFO: Record<Exclude<CaseStudyBuiltWith, "">, BuiltWithInfo> = {
  erp: { kind: "product", chip: "Built on DocLink ERP", name: "DocLink ERP", href: "/products/erp", ctaLabel: "Book a demo", linkLabel: "See DocLink ERP" },
  pos: { kind: "product", chip: "Built on DocLink POS", name: "DocLink POS", href: "/products/pos", ctaLabel: "Book a demo", linkLabel: "See DocLink POS" },
  doctor: {
    kind: "product",
    chip: "Built on DocLink Doctor App",
    name: "DocLink Doctor App",
    href: "/products/doctor",
    ctaLabel: "Book a demo",
    linkLabel: "See the Doctor App",
  },
  software: { kind: "service", chip: "Custom software", name: "Custom software", href: "/services/software", ctaLabel: "Get a quote", linkLabel: "How we build custom software" },
  web: { kind: "service", chip: "Website build", name: "A website built for them", href: "/services/web", ctaLabel: "Get a quote", linkLabel: "How we build websites" },
  mobile: { kind: "service", chip: "Mobile app build", name: "A mobile app built for them", href: "/services/mobile", ctaLabel: "Get a quote", linkLabel: "How we build mobile apps" },
};

/** Labels and links for what a case-study client runs on, or null when it isn't set */
export function builtWithInfo(value: CaseStudyBuiltWith): BuiltWithInfo | null {
  return value ? INFO[value] : null;
}

/** Options for the admin "Built with" select, grouped */
export const BUILT_WITH_OPTIONS = {
  products: (["erp", "pos", "doctor"] as const).map((value) => ({ value, label: INFO[value].name })),
  services: (["software", "web", "mobile"] as const).map((value) => ({
    value,
    label: { software: "Custom software", web: "Website", mobile: "Mobile app" }[value],
  })),
};
