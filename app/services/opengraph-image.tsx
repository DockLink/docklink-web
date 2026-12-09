import { ogCards } from "@/data/seo";
import { ogSize, pageCard } from "@/lib/og/pageCard";

export const alt = "DocLink services: custom software, web and mobile app development";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return pageCard({ ...ogCards.services, footer: "ERP, POS and custom software · Colombo, Sri Lanka" });
}
