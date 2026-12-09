import type { Metadata } from "next";
import AdLanding from "@/components/landing/AdLanding";
import { pageSeo } from "@/data/seo";
import { getProductBySlug } from "@/lib/cms/products";
import { seoMetadata } from "@/lib/seo/shared";

// Google Ads landing page: kept out of search so it doesn't compete with /products/erp
export const metadata: Metadata = seoMetadata({ ...pageSeo.lpErp, path: "/lp/erp", noindex: true });

export default async function Page() {
  const product = await getProductBySlug("erp");
  return <AdLanding slug="erp" product={product} />;
}
