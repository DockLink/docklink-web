import { ogCards } from "@/data/seo";
import { ogSize, pageCard } from "@/lib/og/pageCard";

export const alt = "Book a free demo of DocLink ERP or POS";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return pageCard({ ...ogCards.demo, footer: "ERP, POS and custom software · Colombo, Sri Lanka" });
}
