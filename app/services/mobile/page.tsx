import type { Metadata } from "next";
import ServiceMobile from "@/components/pages/ServiceMobile";
import { serviceExtras } from "@/data/servicePages";
import { getServiceBySlug } from "@/lib/cms/services";
import { ServiceJsonLd, serviceMetadata } from "@/lib/seo/services";

export async function generateMetadata(): Promise<Metadata> {
  const service = await getServiceBySlug("mobile");
  return serviceMetadata({ title: service.seoTitle, description: service.seoDescription, path: "/services/mobile" });
}

export default async function Page() {
  const service = await getServiceBySlug("mobile");
  return (
    <>
      <ServiceJsonLd
        name={service.name}
        description={service.seoDescription}
        path="/services/mobile"
        faq={serviceExtras.mobile.faq}
      />
      <ServiceMobile data={service} />
    </>
  );
}
