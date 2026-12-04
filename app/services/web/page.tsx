import type { Metadata } from "next";
import ServiceWeb from "@/components/pages/ServiceWeb";
import { serviceExtras } from "@/data/servicePages";
import { getServiceBySlug } from "@/lib/cms/services";
import { ServiceJsonLd, serviceMetadata } from "@/lib/seo/services";

export async function generateMetadata(): Promise<Metadata> {
  const service = await getServiceBySlug("web");
  return serviceMetadata({ title: service.seoTitle, description: service.seoDescription, path: "/services/web" });
}

export default async function Page() {
  const service = await getServiceBySlug("web");
  return (
    <>
      <ServiceJsonLd
        name={service.name}
        description={service.seoDescription}
        path="/services/web"
        faq={serviceExtras.web.faq}
      />
      <ServiceWeb data={service} />
    </>
  );
}
