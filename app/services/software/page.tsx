import type { Metadata } from "next";
import ServiceSoftware from "@/components/pages/ServiceSoftware";
import { serviceExtras } from "@/data/servicePages";
import { getPublishedServiceCaseStudies } from "@/lib/cms/caseStudies";
import { getServiceBySlug } from "@/lib/cms/services";
import { ServiceJsonLd } from "@/lib/seo/services";
import { seoMetadata } from "@/lib/seo/shared";

export async function generateMetadata(): Promise<Metadata> {
  const service = await getServiceBySlug("software");
  return seoMetadata({ title: service.seoTitle, description: service.seoDescription, path: "/services/software" });
}

export default async function Page() {
  const [service, cases] = await Promise.all([getServiceBySlug("software"), getPublishedServiceCaseStudies()]);
  return (
    <>
      <ServiceJsonLd
        name={service.name}
        description={service.seoDescription}
        path="/services/software"
        faq={serviceExtras.software.faq}
      />
      <ServiceSoftware data={service} cases={cases} />
    </>
  );
}
