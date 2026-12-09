import { ogCards } from "@/data/seo";
import { ogSize, pageCard } from "@/lib/og/pageCard";

export const alt = "DocLink ERP: accounting, inventory, HR and payroll software for Sri Lanka";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return pageCard({ ...ogCards.erp, footer: "Accounting · Inventory · CRM · HR · Payroll with EPF and ETF" });
}
