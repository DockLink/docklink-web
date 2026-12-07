import type { CSSProperties } from "react";
import Link from "next/link";
import { Building2, CalendarDays, ChevronRight, MapPin, Quote } from "lucide-react";
import CaseHero, { type CaseHeroMeta } from "@/components/case-studies/CaseHero";
import CaseVisual from "@/components/case-studies/CaseVisual";
import StoryNav from "@/components/case-studies/StoryNav";
import ClosingCTA from "@/components/home/ClosingCTA";
import CountUp from "@/components/home/CountUp";
import Statement, { type Word } from "@/components/home/Statement";
import ProcessTimeline from "@/components/services/ProcessTimeline";
import { Section } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Typography";
import { builtWithInfo } from "@/lib/cms/caseStudyBuiltWith";
import { contactHref, type ProductChoice, type ServiceChoice } from "@/lib/contact";
import type { CaseStudyDocument, CaseStudySummary, CtaFields } from "@/lib/cms/types";

/** "a, b and c" */
function listOf(items: string[]) {
  return items.length > 1 ? `${items.slice(0, -1).join(", ")} and ${items.at(-1)}` : (items[0] ?? "");
}

/**
 * "Emaar ran on ~a 300-row Excel workbook~, ~EPF and ETF by hand~ and ~payslips…~."
 * Every word of an old tool is struck, so the strike runs across the whole phrase.
 */
function beforeSentence(client: string, items: string[]): Word[] {
  const words: Word[] = [client, "ran", "on"].map((word) => ({ word }));
  items.forEach((item, i) => {
    const parts = item.split(" ");
    const joiner = i === items.length - 1 ? "." : i === items.length - 2 ? "" : ",";
    parts.forEach((word, j) => words.push({ word, strike: true, tail: j === parts.length - 1 ? joiner || undefined : undefined }));
    if (i === items.length - 2) words.push({ word: "and" });
  });
  return words;
}

export default function CaseStudyDetail({
  data,
  cta,
  next,
}: {
  data: CaseStudyDocument;
  /** The listing's closing band, used when the study has no "built with" */
  cta: CtaFields;
  /** The next story in order, for the "Next story" card */
  next?: CaseStudySummary | null;
}) {
  const cs = data;
  const info = builtWithInfo(cs.builtWith);

  const meta: CaseHeroMeta[] = (
    [
      { icon: Building2, label: "Industry", value: cs.industry },
      { icon: MapPin, label: "Location", value: cs.location },
      { icon: CalendarDays, label: "Launched", value: cs.date },
    ] satisfies CaseHeroMeta[]
  ).filter((m) => m.value);

  const sections = cs.sections.map((s, i) => ({ ...s, anchor: `part-${i + 1}` }));
  const quoteWords = cs.quoteText ? cs.quoteText.split(" ") : [];
  const span = cs.timeline.length > 1 ? `${cs.timeline[0].when} to ${cs.timeline.at(-1)!.when}` : "";

  // At a glance: only the facts this study has
  const glance = [
    { label: "Client", value: cs.client },
    { label: "Industry", value: cs.industry },
    { label: "Size", value: cs.teamSize },
    { label: "Where", value: cs.location },
    { label: "Built with", value: info?.name ?? "" },
    { label: "Timeline", value: span },
  ].filter((g) => g.value);

  const closing = info
    ? {
        label: info.ctaLabel,
        href: contactHref({
          ...(info.kind === "product" ? { product: cs.builtWith as ProductChoice } : { service: cs.builtWith as ServiceChoice }),
          from: `/case-studies/${cs.slug}`,
        }),
      }
    : { label: cta.buttonLabel, href: cta.href };

  return (
    <>
      <CaseHero
        parent={{ label: "Case studies", href: "/case-studies", current: cs.client }}
        headline={cs.headline}
        subhead={cs.subhead}
        meta={meta}
        link={info ? { label: info.chip, href: info.href } : undefined}
        visual={<CaseVisual study={cs} modules={cs.modules} priority />}
      />

      {cs.stats.length > 0 && (
        <section aria-label="Results" className="border-b border-line bg-white">
          <div className="mx-auto w-full max-w-site px-gutter sm:px-6 lg:px-8">
            {/* [TBC] Case-study figures are unverified (see TODO.md) */}
            <dl className="grid grid-cols-2 lg:grid-cols-4">
              {cs.stats.map((s, i) => (
                <div
                  key={s.id}
                  className={[
                    "min-w-0 py-8 sm:py-10",
                    i % 2 === 1 ? "border-l border-line pl-4 sm:pl-8" : "pr-4 sm:pr-8",
                    i > 1 ? "border-t border-line lg:border-t-0" : "",
                    i === 2 ? "lg:border-l lg:pl-8" : "",
                  ].join(" ")}
                >
                  <dt className="sr-only">{s.label}</dt>
                  {/* Stat highlight: a permitted use of the brand gradient */}
                  <dd className="bg-gradient-brand bg-clip-text text-3xl font-semibold text-transparent tabular-nums sm:text-4xl xl:text-5xl">
                    <CountUp value={s.number} />
                  </dd>
                  <dd aria-hidden className="mt-2 text-sm text-muted">
                    {s.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}

      {/* The homepage's problem-then-answer beat, told with this client's own tools */}
      {cs.beforeItems.length > 0 && cs.afterLine && (
        <Statement problem={beforeSentence(cs.client, cs.beforeItems)} answer={cs.afterLine} label={`${cs.client}, before and after`} />
      )}

      {sections.length > 0 && (
        <Section aria-labelledby="story-title">
          <h2 id="story-title" className="sr-only">
            The {cs.client} story
          </h2>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <aside className="lg:col-span-4">
              <div className="space-y-10 lg:sticky lg:top-28">
                {glance.length > 0 && (
                  <div className="rounded-surface border border-line bg-surface p-6">
                    <p className="text-sm font-medium text-subtle">At a glance</p>
                    <dl className="mt-4 space-y-3 text-sm">
                      {glance.map((g) => (
                        <div key={g.label} className="flex justify-between gap-4">
                          <dt className="text-muted">{g.label}</dt>
                          <dd className="text-right font-medium text-ink">{g.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                )}
                {sections.length > 1 && (
                  <div className="hidden lg:block">
                    <StoryNav items={sections.map((s) => ({ id: s.anchor, heading: s.heading }))} />
                  </div>
                )}
              </div>
            </aside>

            {/* A reading rail down the left that fills as the story scrolls past */}
            <div className="story relative pl-6 sm:pl-10 lg:col-span-8">
              <div aria-hidden className="absolute inset-y-0 left-0 w-px bg-line">
                <div className="story-fill absolute inset-0 origin-top bg-brand" />
              </div>
              <div className="space-y-14 sm:space-y-16">
                {sections.map((s) => (
                  <article key={s.id} id={s.anchor} className="scroll-rise scroll-mt-28">
                    <h3 className="text-2xl font-semibold text-ink">{s.heading}</h3>
                    <p className="mt-4 max-w-[65ch] text-lg text-muted">{s.body}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </Section>
      )}

      {(cs.modules.length > 0 || info) && (
        <Section tone="surface" aria-labelledby="built-title">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-6">
              <Heading level={2} id="built-title" className="scroll-rise max-w-[20ch]">
                What we built
              </Heading>
              <p className="scroll-rise mt-4 text-lg text-muted">
                {info?.kind === "product"
                  ? `${info.name}, set up around how ${cs.client} already worked.`
                  : `A system built from scratch around ${cs.client}'s own process.`}
                {cs.modules.length > 0 && ` It covers ${listOf(cs.modules.map((m) => m.toLowerCase()))}.`}
              </p>
            </div>
            {info && (
              <div className="lg:col-span-6 lg:text-right">
                <Link
                  href={info.href}
                  className="group inline-flex items-center gap-1 text-base font-medium text-brand"
                >
                  {info.linkLabel}
                  <ChevronRight
                    aria-hidden
                    className="size-4 transition-transform duration-(--dur-base) ease-standard group-hover:translate-x-1 group-active:translate-x-1"
                    strokeWidth={1.75}
                  />
                </Link>
              </div>
            )}
          </div>
          {cs.modules.length > 0 && (
            // Chips light up in turn as they reveal (home .service-chip)
            <ul data-reveal className="mt-10 flex flex-wrap gap-2">
              {cs.modules.map((m, i) => (
                <li key={m} className="service-chip px-4 py-2 text-base" style={{ "--i": i } as CSSProperties}>
                  {m}
                </li>
              ))}
            </ul>
          )}
        </Section>
      )}

      {cs.timeline.length > 1 && (
        // [TBC] Timelines are drawn from the story text and need confirming (see TODO.md)
        <ProcessTimeline
          tone="white"
          eyebrow="How it went"
          headline="From first call to running on it"
          sub={`The ${cs.client} project, step by step.`}
          steps={cs.timeline.map((t, i) => ({ id: `${i}`, title: t.when || t.label, sub: t.when ? t.label : "", sortOrder: i }))}
        />
      )}

      {cs.quoteText && (
        <Section tone="surface" aria-label={`What ${cs.client} says`}>
          {/* The quote fills in word by word as it scrolls through the screen, like the homepage statement */}
          <figure className="statement max-w-[52rem]">
            <Quote aria-hidden className="size-8 text-brand" strokeWidth={1.5} />
            {/* [TBC] Named testimonial is unverified (see TODO.md) */}
            <blockquote className="mt-6 text-2xl font-medium text-ink sm:text-3xl lg:text-[2.25rem] lg:leading-[1.25]">
              <p>
                {quoteWords.map((word, i) => (
                  <span key={i} className="statement-word" style={{ "--i": i, "--n": quoteWords.length } as CSSProperties}>
                    {/* Quote marks travel with the first and last words so they fill together */}
                    {i === 0 ? "“" : ""}
                    {word}
                    {i === quoteWords.length - 1 ? "”" : " "}
                  </span>
                ))}
              </p>
            </blockquote>
            {cs.quoteName && (
              <figcaption className="mt-8 flex items-center gap-4">
                {cs.avatarInitials && (
                  <span
                    aria-hidden
                    className="flex size-12 shrink-0 items-center justify-center rounded-full bg-navy text-sm font-semibold text-white"
                  >
                    {cs.avatarInitials}
                  </span>
                )}
                <span>
                  <span className="block font-medium text-ink">{cs.quoteName}</span>
                  {cs.quoteTitle && <span className="mt-0.5 block text-sm text-muted">{cs.quoteTitle}</span>}
                </span>
              </figcaption>
            )}
          </figure>
        </Section>
      )}

      {next && (
        <Section aria-labelledby="next-title" space="compact">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <Heading level={2} id="next-title" className="scroll-rise">
              Next story
            </Heading>
            <Link href="/case-studies" className="group inline-flex items-center gap-1 text-sm font-medium text-brand">
              All case studies
              <ChevronRight
                aria-hidden
                className="size-4 transition-transform duration-(--dur-base) ease-standard group-hover:translate-x-1 group-active:translate-x-1"
                strokeWidth={1.75}
              />
            </Link>
          </div>
          <Link
            href={`/case-studies/${next.slug}`}
            className="scroll-rise spotlight group mt-8 grid gap-8 overflow-hidden rounded-surface border border-line bg-surface p-6 transition-colors duration-(--dur-base) hover:border-line-strong sm:p-10 lg:grid-cols-12 lg:items-center lg:gap-12"
          >
            <div className="lg:col-span-5">
              <p className="text-sm text-muted">
                <span className="font-medium text-ink">{next.client}</span>, {next.industry.toLowerCase()}
              </p>
              <p className="mt-3 text-2xl font-semibold text-ink sm:text-3xl">{next.headline}</p>
              <span className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-brand">
                Read the {next.client} story
                <ChevronRight
                  aria-hidden
                  className="size-4 transition-transform duration-(--dur-base) ease-standard group-hover:translate-x-1 group-active:translate-x-1"
                  strokeWidth={1.75}
                />
              </span>
            </div>
            <div className="shot-lift lg:col-span-7">
              <CaseVisual study={next} compact />
            </div>
          </Link>
        </Section>
      )}

      <ClosingCTA headline={cta.headline} sub={cta.sub} cta={closing} />
    </>
  );
}
