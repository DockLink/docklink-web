import type { Metadata } from "next";
import Services from "@/components/pages/Services";
import { listingFaq } from "@/data/servicePages";
import { getPublishedServiceCaseStudies } from "@/lib/cms/caseStudies";
import { getPublishedServiceSummaries, getServiceListing } from "@/lib/cms/services";
import { ServiceJsonLd } from "@/lib/seo/services";
import { seoMetadata } from "@/lib/seo/shared";

export async function generateMetadata(): Promise<Metadata> {
  const listing = await getServiceListing();
  return seoMetadata({ title: listing.seoTitle, description: listing.seoDescription, path: "/services" });
}

export default async function Page() {
  const [listing, services, cases] = await Promise.all([
    getServiceListing(),
    getPublishedServiceSummaries(),
    getPublishedServiceCaseStudies(),
  ]);
  return (
    <>
      <ServiceJsonLd description={listing.seoDescription} path="/services" faq={listingFaq} />
      <Services listing={listing} services={services} cases={cases} />
    </>
  );
}
