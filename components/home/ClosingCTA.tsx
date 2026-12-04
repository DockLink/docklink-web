import { Mail } from "lucide-react";
import Button from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { Heading, Text } from "@/components/ui/Typography";
import { company } from "@/data/company";
import { primaryCta } from "@/data/navigation";

/**
 * The page's conclusion: a navy band (the brand gradient is reserved for hero, buttons and stats).
 * It bookends the hero: the DocLink gear returns, large and faint, turning as the band scrolls
 * through; the spreadsheet grid draws out from behind it; on desktop a soft light follows the
 * cursor (SpotlightTracker). All three are decorative; styles in globals.css, "Closing CTA".
 * Product pages reuse it with their own words; the defaults are the homepage's.
 */
export default function ClosingCTA({
  headline = "Still running the business on spreadsheets?",
  sub = "A 20-minute call is all it takes to work out what you need.",
  cta = primaryCta,
}: {
  headline?: string;
  sub?: string;
  cta?: { label: string; href: string };
} = {}) {
  return (
    <Section
      id="contact"
      tone="navy"
      aria-labelledby="cta-title"
      className="cta-band spotlight spotlight-band relative overflow-hidden"
    >
      {/* Faint grid: echoes the spreadsheet the heading talks about */}
      <div
        aria-hidden
        className="cta-grid bg-grid-ledger pointer-events-none absolute inset-0 text-white opacity-[0.07] [mask-image:radial-gradient(70%_80%_at_80%_50%,black,transparent)]"
      />
      {/* The hero's gear, back for the ending */}
      <div aria-hidden className="cta-gear">
        {/* eslint-disable-next-line @next/next/no-img-element -- decorative, CSS-sized; next/image adds nothing */}
        <img src="/hero/doclink-mark.png" alt="" width={1280} height={1160} loading="lazy" decoding="async" />
      </div>
      <div className="scroll-rise relative grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
        <div className="lg:col-span-8">
          <Heading level={2} size="1" id="cta-title" onNavy className="max-w-[20ch]">
            {headline}
          </Heading>
          <Text variant="lead" onNavy className="mt-4">
            {sub}
          </Text>
        </div>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center lg:col-span-4 lg:flex-col lg:items-start">
          <Button href={cta.href} variant="inverse" size="lg">
            {cta.label}
          </Button>
          <a
            href={`mailto:${company.email}`}
            className="inline-flex h-11 items-center gap-2 rounded-control text-sm font-medium text-on-navy-muted transition-colors duration-(--dur-fast) hover:text-white active:text-white"
          >
            <Mail aria-hidden className="size-4" strokeWidth={1.75} />
            Or email {company.email}
          </a>
        </div>
      </div>
    </Section>
  );
}
