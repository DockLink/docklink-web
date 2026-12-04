import Link from "next/link";
import { ChevronRight } from "lucide-react";
import CaseVisual from "@/components/case-studies/CaseVisual";
import CountUp from "@/components/home/CountUp";
import { Section } from "@/components/ui/Section";
import { builtWithInfo } from "@/lib/cms/caseStudyBuiltWith";
import type { CaseStudySummary } from "@/lib/cms/types";

/**
 * One related case study as a single wide link card with a cursor spotlight: the story
 * and its figures, beside its before/after (or real screenshot, once there is one).
 */
export default function CaseStudyCard({
  study,
  tone = "surface",
}: {
  study: CaseStudySummary;
  tone?: "surface" | "white";
}) {
  const stats = study.stats.slice(0, 2);
  const info = builtWithInfo(study.builtWith);

  return (
    <Section tone={tone} space="compact" aria-label="Related case study">
      <Link
        href={`/case-studies/${study.slug}`}
        className="spotlight group scroll-rise block rounded-surface border border-line bg-white p-6 transition-colors duration-(--dur-fast) hover:border-line-strong sm:p-10"
      >
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <p className="text-sm text-muted">{study.industry} case study</p>
              {info && (
                <span className="rounded-full bg-brand-soft px-2.5 py-0.5 text-xs font-medium text-brand-ink">{info.chip}</span>
              )}
            </div>
            <h2 className="mt-3 text-2xl font-semibold text-ink sm:text-3xl">{study.headline}</h2>
            {stats.length > 0 && (
              // [TBC] Case-study figures are unverified (see TODO.md)
              <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-line pt-6">
                {stats.map((s) => (
                  <div key={s.id} className="flex min-w-0 flex-col-reverse justify-end">
                    <dt className="mt-2 text-sm text-muted">{s.label}</dt>
                    {/* Stat highlight: a permitted use of the brand gradient */}
                    <dd className="bg-gradient-brand bg-clip-text text-3xl font-semibold text-transparent tabular-nums sm:text-4xl">
                      <CountUp value={s.number} />
                    </dd>
                  </div>
                ))}
              </dl>
            )}
            <span className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-brand">
              Read the {study.client} story
              <ChevronRight
                aria-hidden
                className="size-4 transition-transform duration-(--dur-base) ease-standard group-hover:translate-x-1 group-active:translate-x-1"
                strokeWidth={1.75}
              />
            </span>
          </div>
          <div className="shot-lift lg:col-span-6">
            <CaseVisual study={study} compact />
          </div>
        </div>
      </Link>
    </Section>
  );
}
