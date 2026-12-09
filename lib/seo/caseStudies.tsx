import type { FaqItem } from "@/data/faq";
import { builtWithInfo } from "@/lib/cms/caseStudyBuiltWith";
import type { CaseStudyDocument } from "@/lib/cms/types";
import { JsonLd, breadcrumbNode, faqNode, orgRef, pageUrl } from "./shared";

const MONTHS = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];

/** "March 2024" → "2024-03" (an ISO 8601 month); anything else → undefined */
function isoMonth(date: string) {
  const m = date.trim().toLowerCase().match(/^([a-z]+)\s+(\d{4})$/);
  const month = m ? MONTHS.indexOf(m[1]) : -1;
  return m && month >= 0 ? `${m[2]}-${String(month + 1).padStart(2, "0")}` : undefined;
}

/** The listing: breadcrumb and FAQ (no reviews or ratings for the client quotes) */
export function CaseStudyListingJsonLd({ faq }: { faq: FaqItem[] }) {
  return (
    <JsonLd
      graph={[
        breadcrumbNode([{ name: "Case studies", path: "/case-studies" }]),
        ...(faq.length ? [faqNode(faq, "/case-studies")] : []),
      ]}
    />
  );
}

/** One case study: an Article about the client, and the breadcrumb. No Review markup for the quote */
export function CaseStudyJsonLd({ study }: { study: CaseStudyDocument }) {
  const path = `/case-studies/${study.slug}`;
  const url = pageUrl(path);
  const info = builtWithInfo(study.builtWith);
  const article: Record<string, unknown> = {
    "@type": "Article",
    headline: study.headline,
    description: study.seoDescription || study.subhead,
    url,
    image: `${url}/opengraph-image`,
    author: orgRef,
    publisher: orgRef,
    about: { "@type": "Organization", name: study.client },
  };
  const published = isoMonth(study.date);
  if (published) article.datePublished = published;
  if (study.updatedAt) article.dateModified = study.updatedAt;
  if (info?.kind === "product") {
    article.mentions = { "@type": "SoftwareApplication", name: info.name, applicationCategory: "BusinessApplication", url: pageUrl(info.href) };
  }
  return (
    <JsonLd
      graph={[
        article,
        breadcrumbNode([
          { name: "Case studies", path: "/case-studies" },
          { name: study.client, path },
        ]),
      ]}
    />
  );
}
