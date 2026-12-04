import type { Metadata } from "next";
import type { FaqItem } from "@/components/home/FAQ";
import { SITE_URL, company } from "@/data/company";
import { builtWithInfo } from "@/lib/cms/caseStudyBuiltWith";
import type { CaseStudyDocument } from "@/lib/cms/types";

/** Metadata for a case-study page: CMS title and description, canonical and Open Graph text */
export function caseStudyMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "article", title: `${title} | ${company.name}`, description, url: path },
    twitter: { card: "summary_large_image", title: `${title} | ${company.name}`, description },
  };
}

const MONTHS = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];

/** "March 2024" → "2024-03" (an ISO 8601 month); anything else → undefined */
function isoMonth(date: string) {
  const m = date.trim().toLowerCase().match(/^([a-z]+)\s+(\d{4})$/);
  const month = m ? MONTHS.indexOf(m[1]) : -1;
  return m && month >= 0 ? `${m[2]}-${String(month + 1).padStart(2, "0")}` : undefined;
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

const publisher = { "@type": "Organization", name: company.name, url: SITE_URL };

/** The listing: its FAQ (no reviews or ratings for the client quotes) */
export function CaseStudyListingJsonLd({ faq }: { faq: FaqItem[] }) {
  if (!faq.length) return null;
  return (
    <JsonLd
      graph={[
        {
          "@type": "FAQPage",
          url: `${SITE_URL}/case-studies`,
          mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        },
      ]}
    />
  );
}

/** One case study: an Article about the client, and the breadcrumb. No Review markup for the quote */
export function CaseStudyJsonLd({ study }: { study: CaseStudyDocument }) {
  const url = `${SITE_URL}/case-studies/${study.slug}`;
  const info = builtWithInfo(study.builtWith);
  const article: Record<string, unknown> = {
    "@type": "Article",
    headline: study.headline,
    description: study.seoDescription || study.subhead,
    url,
    image: `${url}/opengraph-image`,
    author: publisher,
    publisher,
    about: { "@type": "Organization", name: study.client },
  };
  const published = isoMonth(study.date);
  if (published) article.datePublished = published;
  if (info?.kind === "product") {
    article.mentions = { "@type": "SoftwareApplication", name: info.name, applicationCategory: "BusinessApplication", url: `${SITE_URL}${info.href}` };
  }
  return (
    <JsonLd
      graph={[
        article,
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Case studies", item: `${SITE_URL}/case-studies` },
            { "@type": "ListItem", position: 2, name: study.client, item: url },
          ],
        },
      ]}
    />
  );
}
