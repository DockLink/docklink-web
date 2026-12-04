import Link from "next/link";
import { ChevronRight } from "lucide-react";
import ScrollStory, { type StoryStep } from "@/components/motion/ScrollStory";
import { Heading } from "@/components/ui/Typography";
import { productLinks } from "@/data/navigation";

// Longer benefit lines than the nav uses; name, link and icon come from data/navigation.ts
const details: Record<
  string,
  {
    benefit: string;
    short: string;
    shot: { label: string; src: string; url?: string; phone?: boolean };
  }
> = {
  // Screens are designed mock-ups with sample data (scripts/build-mock-screens.sh).
  // To use a real screenshot, overwrite the PNG with the same name and proportions.
  "/products/erp": {
    benefit: "Accounting, inventory, HR and payroll on one screen, not four spreadsheets.",
    short: "ERP",
    shot: {
      label: "DocLink ERP, inventory screen",
      src: "/screens/home-erp.png",
      url: "erp.doclink.lk/inventory",
    },
  },
  "/products/pos": {
    benefit: "Retail and restaurant billing with live stock counts and shift closeouts.",
    short: "POS",
    shot: {
      label: "DocLink POS, checkout screen",
      src: "/screens/home-pos.png",
      url: "pos.doclink.lk/register",
    },
  },
  "/products/doctor": {
    benefit: "Patient records, appointments and prescriptions from a phone in your pocket.",
    short: "Doctor App",
    shot: {
      label: "Doctor App, today's appointments",
      src: "/screens/home-doctor.png",
      phone: true,
    },
  },
};

const steps: StoryStep[] = productLinks.map((p) => {
  const d = details[p.href];
  const Icon = p.icon;
  return {
    id: p.href,
    title: p.name,
    body: d.benefit,
    marker: <Icon aria-hidden className="size-5" strokeWidth={1.75} />,
    link: { href: p.href, label: `See the ${d.short}` },
    shot: { ...d.shot, path: `public${d.shot.src}` },
  };
});

/**
 * Products as a scroll story: the pinned list and wiping screenshots live in
 * components/motion/ScrollStory.tsx; this supplies the three products.
 */
export default function Products() {
  return (
    <ScrollStory
      label="Products"
      steps={steps}
      header={
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
          <Heading level={2} className="max-w-[18ch]">
            Software built for how you actually work
          </Heading>
          <Link
            href="/products"
            className="inline-flex h-11 shrink-0 items-center gap-1 self-start rounded-control text-sm font-medium text-brand transition-colors duration-(--dur-fast) hover:text-brand-hover active:text-brand-hover sm:self-auto"
          >
            Compare all products
            <ChevronRight aria-hidden className="size-4" strokeWidth={1.75} />
          </Link>
        </div>
      }
    />
  );
}
