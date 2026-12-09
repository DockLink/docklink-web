import type { Metadata } from "next";
import ProductERP from "@/components/pages/ProductERP";
import { productExtras } from "@/data/productPages";
import { getCaseStudySummaryBySlug } from "@/lib/cms/caseStudies";
import { getProductBySlug } from "@/lib/cms/products";
import { ProductJsonLd } from "@/lib/seo/pages";
import { seoMetadata } from "@/lib/seo/shared";

export async function generateMetadata(): Promise<Metadata> {
  const product = await getProductBySlug("erp");
  return seoMetadata({ title: product.seoTitle, description: product.seoDescription, path: "/products/erp" });
}

export default async function Page() {
  const product = await getProductBySlug("erp");
  const relatedCaseStudy = product.relatedCaseStudyId
    ? await getCaseStudySummaryBySlug(product.relatedCaseStudyId)
    : null;
  return (
    <>
      <ProductJsonLd product={product} faq={productExtras.erp.faq} />
      <ProductERP data={product} relatedCaseStudy={relatedCaseStudy} />
    </>
  );
}
