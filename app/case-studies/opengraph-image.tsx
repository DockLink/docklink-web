import { ogCards } from "@/data/seo";
import { ogSize, pageCard } from "@/lib/og/pageCard";

export const alt = "DocLink case studies: what we built and what changed";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return pageCard({ ...ogCards.caseStudies, footer: "ERP, POS and custom software · Colombo, Sri Lanka" });
}
