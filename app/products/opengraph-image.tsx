import { ogCards } from "@/data/seo";
import { ogSize, pageCard } from "@/lib/og/pageCard";

export const alt = "DocLink products: ERP, POS and Doctor App";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return pageCard({ ...ogCards.products, footer: "ERP, POS and custom software · Colombo, Sri Lanka" });
}
