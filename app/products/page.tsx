import type { Metadata } from "next";
import Products from "@/components/pages/Products";
import { listingFaq } from "@/data/productPages";
import { getProductListing, getPublishedProductSummaries } from "@/lib/cms/products";
import { ProductListingJsonLd } from "@/lib/seo/pages";
import { seoMetadata } from "@/lib/seo/shared";

export async function generateMetadata(): Promise<Metadata> {
  const listing = await getProductListing();
  return seoMetadata({ title: listing.seoTitle, description: listing.seoDescription, path: "/products" });
}

export default async function Page() {
  const [listing, products] = await Promise.all([getProductListing(), getPublishedProductSummaries()]);
  return (
    <>
      <ProductListingJsonLd faq={listingFaq} />
      <Products listing={listing} products={products} />
    </>
  );
}
