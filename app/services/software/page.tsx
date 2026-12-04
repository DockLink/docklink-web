import type { Metadata } from "next";
import ServiceSoftware from "@/components/pages/ServiceSoftware";
import { serviceExtras } from "@/data/servicePages";
import { getServiceBySlug } from "@/lib/cms/services";
import { ServiceJsonLd, serviceMetadata } from "@/lib/seo/services";

export async function generateMetadata(): Promise<Metadata> {
  const service = await getServiceBySlug("software");
  return serviceMetadata({ title: service.seoTitle, description: service.seoDescription, path: "/services/software" });
}

export default async function Page() {
  const service = await getServiceBySlug("software");
  return (
    <>
      <ServiceJsonLd
        name={service.name}
        description={service.seoDescription}
        path="/services/software"
        faq={serviceExtras.software.faq}
      />
      <ServiceSoftware data={service} />
    </>
  );
}
