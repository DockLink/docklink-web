import type { FaqItem } from "@/data/faq";
import { SITE_URL, company } from "@/data/company";
import type { ProductDocument } from "@/lib/cms/types";
import { JsonLd, breadcrumbNode, faqNode, orgRef, organizationNodes, pageUrl } from "./shared";

export { seoMetadata } from "./shared";

/** Home: who we are (Organization, plus LocalBusiness once the address is confirmed), the site, and the FAQ */
export function HomeJsonLd({ faq }: { faq: FaqItem[] }) {
  return (
    <JsonLd
      graph={[
        ...organizationNodes(),
        { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: SITE_URL, name: company.name, publisher: orgRef, inLanguage: "en-LK" },
        faqNode(faq, "/"),
      ]}
    />
  );
}

export function AboutJsonLd() {
  return (
    <JsonLd
      graph={[
        { "@type": "AboutPage", url: pageUrl("/about"), name: `About ${company.name}`, about: orgRef },
        breadcrumbNode([{ name: "About", path: "/about" }]),
      ]}
    />
  );
}

/** Contact: the Organization (and LocalBusiness once confirmed) with the page, breadcrumb and FAQ */
export function ContactJsonLd({ faq }: { faq: FaqItem[] }) {
  return (
    <JsonLd
      graph={[
        ...organizationNodes(),
        { "@type": "ContactPage", url: pageUrl("/contact"), name: `Contact ${company.name}`, about: orgRef },
        breadcrumbNode([{ name: "Contact", path: "/contact" }]),
        ...(faq.length ? [faqNode(faq, "/contact")] : []),
      ]}
    />
  );
}

/** The products overview: breadcrumb and its FAQ */
export function ProductListingJsonLd({ faq }: { faq: FaqItem[] }) {
  return (
    <JsonLd
      graph={[breadcrumbNode([{ name: "Products", path: "/products" }]), ...(faq.length ? [faqNode(faq, "/products")] : [])]}
    />
  );
}

/** Category per product, and the platform only where the site already states it (ERP: "Runs in your browser") */
const productFacts: Record<string, { category: string; os?: string }> = {
  erp: { category: "BusinessApplication", os: "Web browser" },
  pos: { category: "BusinessApplication" },
  doctor: { category: "MedicalApplication" },
};

/**
 * A product page: the SoftwareApplication (no prices or ratings: we don't publish
 * either), the breadcrumb and the FAQ. Features come from the modules or steps the page shows.
 */
export function ProductJsonLd({ product, faq }: { product: ProductDocument; faq: FaqItem[] }) {
  const path = `/products/${product.slug}`;
  const facts = productFacts[product.slug] ?? { category: "BusinessApplication" };
  const features = product.moduleGroups.length
    ? product.moduleGroups.flatMap((g) => g.modules.map((m) => m.name))
    : product.features.map((f) => f.label || f.title);
  const app: Record<string, unknown> = {
    "@type": "SoftwareApplication",
    "@id": `${pageUrl(path)}#software`,
    name: `DocLink ${product.name.replace(/ System$/, "")}`,
    description: product.seoDescription,
    url: pageUrl(path),
    applicationCategory: facts.category,
    publisher: orgRef,
    provider: orgRef,
  };
  if (facts.os) app.operatingSystem = facts.os;
  if (features.length) app.featureList = features.filter(Boolean).join(", ");
  return (
    <JsonLd
      graph={[
        app,
        breadcrumbNode([
          { name: "Products", path: "/products" },
          { name: product.name, path },
        ]),
        ...(faq.length ? [faqNode(faq, path)] : []),
      ]}
    />
  );
}
