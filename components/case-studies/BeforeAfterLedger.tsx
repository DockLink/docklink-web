import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import CountUp from "@/components/home/CountUp";
import { Section } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Typography";
import { builtWithInfo } from "@/lib/cms/caseStudyBuiltWith";
import type { CaseStudySummary } from "@/lib/cms/types";

/**
 * The whole portfolio in one read: per client, what they ran on before (struck through),
 * what they run on now, and the figure that changed. Each row opens the story.
 *
 * Motion: rows sweep brand-soft on hover, tap and focus (.service-row, as on home). As
 * each row enters the screen its old tools are struck through in turn (.ba-strike +
 * data-reveal, globals.css "Before and after") and the figure counts up. Resting state
 * (reduced motion, no JS): struck and counted.
 */
export default function BeforeAfterLedger({ studies }: { studies: CaseStudySummary[] }) {
  const rows = studies.filter((s) => s.beforeItems.length || s.afterLine);
  if (!rows.length) return null;

  return (
    <Section aria-labelledby="ledger-title">
      <div className="max-w-[40rem]">
        <Heading level={2} id="ledger-title" className="scroll-rise">
          Before and after, at a glance
        </Heading>
        <p className="scroll-rise mt-4 text-lg text-muted">What each business ran on, what it runs on now, and what changed.</p>
      </div>

      {/* Column labels for the table-like layout at lg; each row repeats them for phones */}
      <div
        aria-hidden
        className="mt-12 hidden grid-cols-12 gap-6 border-b border-line pb-3 text-sm font-medium text-subtle lg:grid"
      >
        <span className="col-span-3">Client</span>
        <span className="col-span-3">Before</span>
        <span className="col-span-4">Now</span>
        <span className="col-span-2">What changed</span>
      </div>

      <ul className="mt-8 border-t border-line lg:mt-0 lg:border-t-0">
        {rows.map((s, i) => {
          const info = builtWithInfo(s.builtWith);
          const stat = s.stats[0];
          return (
            <li key={s.slug} data-reveal className="scroll-rise border-b border-line" style={{ "--rise-i": i } as CSSProperties}>
              <Link
                href={`/case-studies/${s.slug}`}
                className="service-row group -mx-3 grid gap-4 rounded-surface px-3 py-6 sm:py-8 lg:grid-cols-12 lg:items-center lg:gap-6"
              >
                <div className="lg:col-span-3">
                  <p className="text-xl font-semibold tracking-[-0.01em] text-ink sm:text-2xl">{s.client}</p>
                  <p className="mt-1 text-sm text-muted">{s.industry}</p>
                </div>

                <div className="lg:col-span-3">
                  <p className="text-xs font-medium text-subtle lg:sr-only">Before</p>
                  <ul className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-muted lg:mt-0">
                    {s.beforeItems.map((item, j) => (
                      <li key={item}>
                        <s className="ba-strike" style={{ "--i": j } as CSSProperties}>
                          {item}
                        </s>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex gap-3 lg:col-span-4">
                  <ArrowRight aria-hidden className="mt-1 hidden size-4 shrink-0 text-brand lg:block" strokeWidth={1.75} />
                  <div>
                    <p className="text-xs font-medium text-subtle lg:sr-only">Now</p>
                    {info && (
                      <span className="mt-1 inline-block rounded-full bg-brand-soft px-2.5 py-0.5 text-xs font-medium text-brand-ink lg:mt-0">
                        {info.chip}
                      </span>
                    )}
                    {s.afterLine && <p className="mt-2 text-ink">{s.afterLine}</p>}
                  </div>
                </div>

                <div className="flex items-end justify-between gap-4 lg:col-span-2">
                  {stat && (
                    // [TBC] Case-study figures are unverified (see TODO.md)
                    <p>
                      {/* Stat highlight: a permitted use of the brand gradient */}
                      <span className="block whitespace-nowrap bg-gradient-brand bg-clip-text text-3xl font-semibold text-transparent tabular-nums">
                        <CountUp value={stat.number} />
                      </span>
                      <span className="mt-1 block text-sm text-muted">{stat.label}</span>
                    </p>
                  )}
                  <ChevronRight
                    aria-hidden
                    className="size-5 shrink-0 self-center text-subtle transition-[color,transform] duration-(--dur-base) ease-standard group-hover:translate-x-0.5 group-hover:text-brand group-active:translate-x-0.5 group-active:text-brand"
                    strokeWidth={1.75}
                  />
                </div>
                <span className="sr-only">Read the {s.client} story</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
