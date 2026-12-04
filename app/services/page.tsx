import type { Metadata } from "next";
import Services from "@/components/pages/Services";
import { listingFaq } from "@/data/servicePages";
import { getPublishedServiceSummaries, getServiceListing } from "@/lib/cms/services";
import { ServiceJsonLd, serviceMetadata } from "@/lib/seo/services";

export async function generateMetadata(): Promise<Metadata> {
  const listing = await getServiceListing();
  return serviceMetadata({ title: listing.seoTitle, description: listing.seoDescription, path: "/services" });
}

export default async function Page() {
  const [listing, services] = await Promise.all([getServiceListing(), getPublishedServiceSummaries()]);
  return (
    <>
      <ServiceJsonLd description={listing.seoDescription} path="/services" faq={listingFaq} />
      <Services listing={listing} services={services} />
    </>
  );
}
