import type { FaqItem } from "@/data/faq";
import { JsonLd, breadcrumbNode, faqNode, orgRef, pageUrl } from "./shared";

/**
 * Structured data for a service page: the service (no prices or ratings), the
 * breadcrumb and, when the page has one, its FAQ. The overview passes no name, so it
 * gets the breadcrumb and FAQ only.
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
  const url = pageUrl(path);
  const graph: Record<string, unknown>[] = [];
  if (name) {
    graph.push({
      "@type": "Service",
      "@id": `${url}#service`,
      name,
      serviceType: name,
      description,
      url,
      areaServed: { "@type": "Country", name: "Sri Lanka" },
      provider: orgRef,
    });
    graph.push(
      breadcrumbNode([
        { name: "Services", path: "/services" },
        { name, path },
      ]),
    );
  } else {
    graph.push(breadcrumbNode([{ name: "Services", path: "/services" }]));
  }
  if (faq.length) graph.push(faqNode(faq, path));
  return <JsonLd graph={graph} />;
}
