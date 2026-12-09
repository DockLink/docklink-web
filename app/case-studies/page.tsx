import type { Metadata } from "next";
import CaseStudies from "@/components/pages/CaseStudies";
import { listingFaq } from "@/data/caseStudyPages";
import { getCaseStudyBySlug, getCaseStudyListing, getPublishedCaseStudySummaries } from "@/lib/cms/caseStudies";
import { CaseStudyListingJsonLd } from "@/lib/seo/caseStudies";
import { seoMetadata } from "@/lib/seo/shared";

export async function generateMetadata(): Promise<Metadata> {
  const listing = await getCaseStudyListing();
  return seoMetadata({ title: listing.seoTitle, description: listing.seoDescription, path: "/case-studies" });
}

export default async function Page() {
  const [listing, studies] = await Promise.all([getCaseStudyListing(), getPublishedCaseStudySummaries()]);
  // The featured story shows a line of its quote, which only the full document carries
  const lead = studies[0] ? await getCaseStudyBySlug(studies[0].slug) : null;
  return (
    <>
      <CaseStudyListingJsonLd faq={listingFaq} />
      <CaseStudies listing={listing} studies={studies} lead={lead} />
    </>
  );
}
