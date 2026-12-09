import type { Metadata } from "next";
import ProductDoctor from "@/components/pages/ProductDoctor";
import { productExtras } from "@/data/productPages";
import { getProductBySlug } from "@/lib/cms/products";
import { ProductJsonLd } from "@/lib/seo/pages";
import { seoMetadata } from "@/lib/seo/shared";

export async function generateMetadata(): Promise<Metadata> {
  const product = await getProductBySlug("doctor");
  return seoMetadata({ title: product.seoTitle, description: product.seoDescription, path: "/products/doctor" });
}

export default async function Page() {
  const product = await getProductBySlug("doctor");
  return (
    <>
      <ProductJsonLd product={product} faq={productExtras.doctor.faq} />
      <ProductDoctor data={product} />
    </>
  );
}
