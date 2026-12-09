import { ogCards } from "@/data/seo";
import { ogSize, pageCard } from "@/lib/og/pageCard";

export const alt = "DocLink POS: POS system for Sri Lankan shops and restaurants";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return pageCard({ ...ogCards.pos, footer: "Book a free demo · Colombo, Sri Lanka" });
}
