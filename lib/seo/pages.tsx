import type { Metadata } from "next";
import type { FaqItem } from "@/components/home/FAQ";
import { SITE_URL, company } from "@/data/company";

/** Metadata for a company page: title, description, canonical and Open Graph text */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", title, description, url: path },
    twitter: { card: "summary_large_image", title, description },
  };
}

function JsonLd({ graph }: { graph: Record<string, unknown>[] }) {
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output; "<" escaped so text can never close the script tag
      dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c") }}
    />
  );
}

/** Points at the Organization in the root layout rather than repeating it */
const organization = { "@type": "Organization", name: company.name, url: SITE_URL };

function breadcrumb(name: string, path: string) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name, item: `${SITE_URL}${path}` },
    ],
  };
}

export function AboutJsonLd() {
  return (
    <JsonLd
      graph={[
        { "@type": "AboutPage", url: `${SITE_URL}/about`, name: `About ${company.name}`, about: organization },
        breadcrumb("About", "/about"),
      ]}
    />
  );
}

export function ContactJsonLd({ faq }: { faq: FaqItem[] }) {
  return (
    <JsonLd
      graph={[
        { "@type": "ContactPage", url: `${SITE_URL}/contact`, name: `Contact ${company.name}`, about: organization },
        breadcrumb("Contact", "/contact"),
        {
          "@type": "FAQPage",
          url: `${SITE_URL}/contact`,
          mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        },
      ]}
    />
  );
}
