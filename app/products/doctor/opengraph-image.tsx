import { ogCards } from "@/data/seo";
import { ogSize, pageCard } from "@/lib/og/pageCard";

export const alt = "DocLink Doctor App for clinics in Sri Lanka";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return pageCard({ ...ogCards.doctor, footer: "Patient records · Appointments · Prescriptions · Ward rounds" });
}
