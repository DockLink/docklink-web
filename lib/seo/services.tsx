import type { Metadata } from "next";
import type { FaqItem } from "@/components/home/FAQ";
import { SITE_URL, company } from "@/data/company";

/** Metadata for a service page: title and description from the CMS, plus canonical and Open Graph text */
export function serviceMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} | ${company.name}`, description, url: path },
    twitter: { title: `${title} | ${company.name}`, description },
  };
}

/**
 * Structured data for a service page: the service (no prices or ratings) and,
 * when the page has one, its FAQ. Rendered as a JSON-LD script in the page body.
 */
export function ServiceJsonLd({
  name,
  description,
  path,
  faq,
}: {
  name?: string;
  description: string;
  path: string;
  faq: FaqItem[];
}) {
  const url = `${SITE_URL}${path}`;
  const graph: Record<string, unknown>[] = [];
  if (name) {
    graph.push({
      "@type": "Service",
      name,
      serviceType: name,
      description,
      url,
      areaServed: { "@type": "Country", name: "Sri Lanka" },
      provider: { "@type": "Organization", name: company.name, url: SITE_URL },
    });
  }
  if (faq.length) {
    graph.push({
      "@type": "FAQPage",
      url,
      mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    });
  }
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output; "<" escaped so text can never close the script tag
      dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c") }}
    />
  );
}
