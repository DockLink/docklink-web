import { ogCards } from "@/data/seo";
import { ogSize, pageCard } from "@/lib/og/pageCard";

export const alt = "DocLink ERP: ERP software for Sri Lankan businesses";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return pageCard({ ...ogCards.erp, footer: "Book a free demo · Colombo, Sri Lanka" });
}
