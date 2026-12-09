import type { Metadata } from "next";
import ProductPOS from "@/components/pages/ProductPOS";
import { productExtras } from "@/data/productPages";
import { getCaseStudySummaryBySlug } from "@/lib/cms/caseStudies";
import { getProductBySlug } from "@/lib/cms/products";
import { ProductJsonLd } from "@/lib/seo/pages";
import { seoMetadata } from "@/lib/seo/shared";

export async function generateMetadata(): Promise<Metadata> {
  const product = await getProductBySlug("pos");
  return seoMetadata({ title: product.seoTitle, description: product.seoDescription, path: "/products/pos" });
}

export default async function Page() {
  const product = await getProductBySlug("pos");
  const relatedCaseStudy = product.relatedCaseStudyId
    ? await getCaseStudySummaryBySlug(product.relatedCaseStudyId)
    : null;
  return (
    <>
      <ProductJsonLd product={product} faq={productExtras.pos.faq} />
      <ProductPOS data={product} relatedCaseStudy={relatedCaseStudy} />
    </>
  );
}
