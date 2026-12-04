import type { CSSProperties } from "react";
import Link from "next/link";
import { Check, ChevronRight } from "lucide-react";
import ProductIcon from "@/components/icons/ProductIcon";
import { Section } from "@/components/ui/Section";
import { Heading, Text } from "@/components/ui/Typography";
import { cn } from "@/components/ui/cn";

type Branch = {
  title: string;
  lead: string;
  points: string[];
  link: { href: string; label: string };
};

function BranchCard({ branch, icon, tone, i }: { branch: Branch; icon: string; tone: "plain" | "brand"; i: number }) {
  // fork-a / fork-b: hovering or focusing this answer lights its half of the fork (globals.css)
  const brand = tone === "brand";
  return (
    <div
      className={cn(
        "draw-fade flex h-full flex-col rounded-surface border p-6 transition-colors duration-(--dur-base) sm:p-8",
        brand ? "fork-b border-brand/30 bg-brand-soft/60 hover:border-brand/60" : "fork-a border-line bg-white hover:border-line-strong",
      )}
      style={{ "--i": i } as CSSProperties}
    >
      <span
        className={cn(
          "flex size-11 items-center justify-center rounded-control",
          brand ? "bg-brand text-white" : "bg-surface text-ink",
        )}
      >
        <ProductIcon name={icon} className="size-5" />
      </span>
      <h3 className="mt-6 text-2xl font-semibold text-ink">{branch.title}</h3>
      <p className="mt-2 text-base text-muted">{branch.lead}</p>
      <p className="mt-6 text-sm font-medium text-ink">Best if</p>
      <ul className="mt-3 flex-1 space-y-3">
        {branch.points.map((p) => (
          <li key={p} className="flex gap-3 text-base text-ink-2">
            <Check aria-hidden className="mt-1 size-4 shrink-0 text-brand" strokeWidth={2} />
            {p}
          </li>
        ))}
      </ul>
      <Link
        href={branch.link.href}
        className="group mt-8 inline-flex h-11 items-center gap-1 self-start text-sm font-medium text-brand hover:text-brand-hover"
      >
        {branch.link.label}
        <ChevronRight
          aria-hidden
          className="size-4 transition-transform duration-(--dur-base) ease-standard group-hover:translate-x-1"
          strokeWidth={1.75}
        />
      </Link>
    </div>
  );
}

/**
 * The /services signature: the visitor's real first question, answered honestly.
 * One line comes down from the question and splits to the two answers; it draws
 * once on reveal, then the answers fade up; hovering an answer lights its
 * half of the line (globals.css, "Service pages").
 * Phones: a single short line, then the answers stacked.
 */
export default function ServiceFork({
  title,
  sub,
  product,
  custom,
}: {
  title: string;
  sub: string;
  product: Branch;
  custom: Branch;
}) {
  return (
    <Section aria-labelledby="fork-title">
      <div data-reveal="" className="fork">
        <div className="mx-auto max-w-[40rem] text-center">
          <Heading level={2} id="fork-title">
            {title}
          </Heading>
          <Text className="mx-auto mt-4 text-muted">{sub}</Text>
        </div>

        {/* The fork: a stem from the question that splits to the two answers. Decorative;
            the headings below say what each side is. Draws once on reveal (globals.css). */}
        <div aria-hidden className="relative mx-auto mt-6 h-8 md:mt-8 md:h-20">
          <span className="fork-stem absolute left-1/2 top-0 h-8 w-px bg-brand md:h-10" />
          {/* Two halves, so each can light up with its own answer */}
          <span className="fork-half fork-half-a absolute left-[calc(25%-0.375rem)] right-1/2 top-10 hidden h-10 rounded-tl-2xl border-l border-t md:block" />
          <span className="fork-half fork-half-b absolute left-1/2 right-[calc(25%-0.375rem)] top-10 hidden h-10 rounded-tr-2xl border-r border-t md:block" />
        </div>

        <div className="grid gap-4 md:grid-cols-2 md:gap-6">
          <BranchCard branch={product} icon="erp" tone="plain" i={0} />
          <BranchCard branch={custom} icon="software" tone="brand" i={1} />
        </div>
      </div>
    </Section>
  );
}
