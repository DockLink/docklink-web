import { company } from "@/data/company";
import { ogSize, pageCard } from "@/lib/og/pageCard";

export const alt = "Contact DocLink Technologies";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return pageCard({
    kicker: "Contact",
    headline: "Tell us how you work today",
    footer: `Book a demo or get a quote · ${company.email}`,
  });
}
