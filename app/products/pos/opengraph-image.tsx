import { ogCards } from "@/data/seo";
import { ogSize, pageCard } from "@/lib/og/pageCard";

export const alt = "DocLink POS: POS system with live stock across branches";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return pageCard({ ...ogCards.pos, footer: "Barcode billing · Card and LankaQR · Live stock · End-of-day reports" });
}
