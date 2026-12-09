import { ogCards } from "@/data/seo";
import { ogSize, pageCard } from "@/lib/og/pageCard";

export const alt = "Website development in Sri Lanka by DocLink";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return pageCard({ ...ogCards.web, footer: "Fast on phones · Set up for Google · One clear next step" });
}
