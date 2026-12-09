import { ogCards } from "@/data/seo";
import { ogSize, pageCard } from "@/lib/og/pageCard";

export const alt = "Mobile app development for iOS and Android by DocLink";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return pageCard({ ...ogCards.mobile, footer: "iPhone and Android · Works offline · Published to both stores" });
}
