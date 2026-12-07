import { company } from "@/data/company";
import { ogSize, pageCard } from "@/lib/og/pageCard";

export const alt = "About DocLink Technologies";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return pageCard({
    kicker: "About us",
    headline: "Built for businesses where the owner is still the system",
    footer: `ERP, POS and custom software · ${company.address.city}, ${company.address.country} · Est. ${company.founded}`,
  });
}
