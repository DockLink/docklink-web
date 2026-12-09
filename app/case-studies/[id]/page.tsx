import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseStudyDetail from "@/components/pages/CaseStudyDetail";
import { getCaseStudyBySlug, getCaseStudyListing, getPublishedCaseStudySummaries, nextStudy } from "@/lib/cms/caseStudies";
import { CaseStudyJsonLd } from "@/lib/seo/caseStudies";
import { seoMetadata } from "@/lib/seo/shared";

export const dynamicParams = true;

export async function generateStaticParams() {
  const studies = await getPublishedCaseStudySummaries();
  return studies.map((study) => ({ id: study.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/case-studies/[id]">): Promise<Metadata> {
  const { id } = await params;
  const cs = await getCaseStudyBySlug(id);
  if (!cs) return { title: "Case study" };
  return seoMetadata({
    title: cs.seoTitle || cs.client,
    description: cs.seoDescription || cs.subhead,
    path: `/case-studies/${cs.slug}`,
    type: "article",
  });
}

export default async function Page({
  params,
}: PageProps<"/case-studies/[id]">) {
  const { id } = await params;
  const [cs, listing, studies] = await Promise.all([
    getCaseStudyBySlug(id),
    getCaseStudyListing(),
    getPublishedCaseStudySummaries(),
  ]);
  if (!cs) notFound();
  return (
    <>
      <CaseStudyJsonLd study={cs} />
      <CaseStudyDetail data={cs} cta={listing.cta} next={nextStudy(studies, cs.slug)} />
    </>
  );
}
