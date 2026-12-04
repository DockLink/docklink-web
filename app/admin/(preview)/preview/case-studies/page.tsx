import type { Metadata } from "next";
import PreviewPage from "@/components/preview/PreviewPage";
import CaseStudies from "@/components/pages/CaseStudies";
import { getAllCaseStudySummaries, getCaseStudyBySlugForAdmin, getCaseStudyListing } from "@/lib/cms/caseStudies";
import { cmsEditorPath, cmsLivePath } from "@/lib/cms/preview";

export const metadata: Metadata = {
  title: "Case studies listing (Preview)",
};

export default async function CaseStudyListingPreviewPage() {
  const [listing, all] = await Promise.all([getCaseStudyListing(), getAllCaseStudySummaries()]);
  const studies = all.filter((study) => study.published);
  const lead = studies[0] ? await getCaseStudyBySlugForAdmin(studies[0].slug) : null;

  return (
    <PreviewPage editorHref={cmsEditorPath("case-studies")} liveHref={cmsLivePath("case-studies")}>
      <CaseStudies listing={listing} studies={studies} lead={lead} />
    </PreviewPage>
  );
}
