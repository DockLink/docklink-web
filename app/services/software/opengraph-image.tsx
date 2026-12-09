import { ogCards } from "@/data/seo";
import { ogSize, pageCard } from "@/lib/og/pageCard";

export const alt = "Custom software development in Sri Lanka by DocLink";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return pageCard({ ...ogCards.software, footer: "Workflows · Approvals · Roles · Integrations" });
}
