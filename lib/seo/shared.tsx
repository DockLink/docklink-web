import type { Metadata } from "next";
import type { FaqItem } from "@/data/faq";
import { SITE_URL, company } from "@/data/company";
import { DESCRIPTION_MAX, DESCRIPTION_MIN, TITLE_MAX } from "./limits";

const BRAND = " | DocLink";

/**
 * The title as it appears in search. A title that already names DocLink is used as is.
 * Otherwise "| DocLink" goes on the end, when that still fits in 60 characters
 * (CMS titles written before the brand suffix rule, such as case-study titles).
 */
export function brandTitle(title: string) {
  const t = title.trim();
  if (/doclink/i.test(t)) return t;
  return (t + BRAND).length <= TITLE_MAX ? t + BRAND : t;
}

/** In development, warns when a page's title or description breaks the length rules (data/seo.ts) */
function checkLengths(path: string, title: string, description: string) {
  if (process.env.NODE_ENV !== "development") return;
  if (title.length > TITLE_MAX) console.warn(`[seo] ${path}: title is ${title.length} characters (max ${TITLE_MAX}): "${title}"`);
  const d = description.length;
  if (d < DESCRIPTION_MIN || d > DESCRIPTION_MAX) {
    console.warn(`[seo] ${path}: description is ${d} characters (want ${DESCRIPTION_MIN}–${DESCRIPTION_MAX}): "${description}"`);
  }
}

/**
 * Metadata for any public page: search title, description, canonical, Open Graph and X
 * text. The share image comes from the route's opengraph-image file.
 */
export function seoMetadata({
  title,
  description,
  path,
  type = "website",
  noindex = false,
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  /** Ad landing pages: kept out of search so they don't compete with the main pages */
  noindex?: boolean;
}): Metadata {
  const full = brandTitle(title);
  checkLengths(path, full, description);
  return {
    title: { absolute: full },
    description,
    alternates: { canonical: path },
    openGraph: { type, siteName: company.name, locale: "en_LK", title: full, description, url: path },
    twitter: { card: "summary_large_image", title: full, description },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

export const ORG_ID = `${SITE_URL}/#organization`;
export const LOCAL_BUSINESS_ID = `${SITE_URL}/#localbusiness`;

/** Points at the Organization described on Home and Contact, without repeating it */
export const orgRef = { "@id": ORG_ID };

export const pageUrl = (path: string) => `${SITE_URL}${path === "/" ? "" : path}`;

/** Only confirmed facts: the address and LocalBusiness appear once company.addressConfirmed is true */
export function organizationNodes(): Record<string, unknown>[] {
  const address = {
    "@type": "PostalAddress",
    streetAddress: company.address.street,
    addressLocality: company.address.city,
    addressCountry: "LK",
  };
  const org: Record<string, unknown> = {
    "@type": "Organization",
    "@id": ORG_ID,
    name: company.name,
    legalName: company.legalName,
    url: SITE_URL,
    logo: `${SITE_URL}/doclink-logo.png`,
    email: company.email,
    telephone: company.phoneHref.replace("tel:", ""),
    foundingDate: String(company.founded),
    areaServed: { "@type": "Country", name: "Sri Lanka" },
  };
  const sameAs = company.social.map((s) => s.href).filter(Boolean);
  if (sameAs.length) org.sameAs = sameAs;
  if (!company.addressConfirmed) return [org];

  org.address = address;
  return [
    org,
    {
      "@type": "LocalBusiness",
      "@id": LOCAL_BUSINESS_ID,
      name: company.name,
      url: SITE_URL,
      image: `${SITE_URL}/doclink-logo.png`,
      telephone: company.phoneHref.replace("tel:", ""),
      email: company.email,
      address,
      parentOrganization: orgRef,
    },
  ];
}

export function faqNode(faq: FaqItem[], path: string) {
  return {
    "@type": "FAQPage",
    url: pageUrl(path),
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

/** Home > … > the page. Pass every level after Home. */
export function breadcrumbNode(trail: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...trail].map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: pageUrl(item.path),
    })),
  };
}

export function JsonLd({ graph }: { graph: Record<string, unknown>[] }) {
  if (!graph.length) return null;
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output; "<" escaped so text can never close the script tag
      dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c") }}
    />
  );
}
