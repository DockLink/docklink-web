import { ogCards } from "@/data/seo";
import { ogSize, pageCard } from "@/lib/og/pageCard";

export const alt = "DocLink Technologies: ERP, POS and custom software in Sri Lanka";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return pageCard({ ...ogCards.home, footer: "ERP, POS and custom software · Colombo, Sri Lanka" });
}
