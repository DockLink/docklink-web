import type { Metadata } from "next";
import AdLanding from "@/components/landing/AdLanding";
import { pageSeo } from "@/data/seo";
import { getProductBySlug } from "@/lib/cms/products";
import { seoMetadata } from "@/lib/seo/shared";

// Google Ads landing page: kept out of search so it doesn't compete with /products/pos
export const metadata: Metadata = seoMetadata({ ...pageSeo.lpPos, path: "/lp/pos", noindex: true });

export default async function Page() {
  const product = await getProductBySlug("pos");
  return <AdLanding slug="pos" product={product} />;
}
