import type { CSSProperties } from "react";
import Link from "next/link";
import { ChevronRight, Quote } from "lucide-react";
import BeforeAfterLedger from "@/components/case-studies/BeforeAfterLedger";
import CaseHero from "@/components/case-studies/CaseHero";
import CaseStudyGrid, { type GridCard, type GridGroup } from "@/components/case-studies/CaseStudyGrid";
import CaseVisual from "@/components/case-studies/CaseVisual";
import ClosingCTA from "@/components/home/ClosingCTA";
import CountUp from "@/components/home/CountUp";
import FAQ from "@/components/home/FAQ";
import { Section } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Typography";
import { cn } from "@/components/ui/cn";
import { businessCount, FILTER_MIN_STUDIES, listingClosing, listingFaq, notYourIndustry } from "@/data/caseStudyPages";
import { builtWithInfo } from "@/lib/cms/caseStudyBuiltWith";
import type { CaseStudyDocument, CaseStudyListing, CaseStudySummary } from "@/lib/cms/types";

/** Stretched link: makes the whole card clickable with a single focus stop */
const stretched =
  "after:absolute after:inset-0 after:z-10 after:rounded-surface focus-visible:outline-none " +
  "focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-brand";

/** Filter group for a study: each product on its own, all custom work together */
function groupOf(study: CaseStudySummary) {
  const info = builtWithInfo(study.builtWith);
  if (!info) return "other";
  return info.kind === "product" ? study.builtWith : "custom";
}

function groupsFor(studies: CaseStudySummary[]): GridGroup[] {
  if (studies.length < FILTER_MIN_STUDIES) return [];
  const labels: Record<string, string> = { custom: "Custom software", other: "Other" };
  const counts = new Map<string, number>();
  for (const s of studies) counts.set(groupOf(s), (counts.get(groupOf(s)) ?? 0) + 1);
  return [...counts.entries()].map(([id, count]) => ({
    id,
    count,
    label: labels[id] ?? builtWithInfo(id as CaseStudySummary["builtWith"])?.name ?? id,
  }));
}

/** "ERP, POS and custom software", from what the published studies were built with */
function builtSummary(studies: CaseStudySummary[]) {
  const parts: string[] = [];
  const has = (v: string) => studies.some((s) => s.builtWith === v);
  if (has("erp")) parts.push("ERP");
  if (has("pos")) parts.push("POS");
  if (has("doctor")) parts.push("Doctor App");
  if (studies.some((s) => builtWithInfo(s.builtWith)?.kind === "service")) parts.push("custom software");
  if (!parts.length) return "";
  const list = parts.length > 1 ? `${parts.slice(0, -1).join(", ")} and ${parts.at(-1)}` : parts[0];
  return `Built on ${list}`;
}

function Stats({ study, large }: { study: CaseStudySummary; large?: boolean }) {
  const stats = study.stats.slice(0, 2);
  if (!stats.length) return null;
  return (
    // [TBC] Case-study figures are unverified (see TODO.md)
    <dl className="grid grid-cols-2 gap-6 border-t border-line pt-6">
      {stats.map((s) => (
        <div key={s.id} className="flex min-w-0 flex-col-reverse justify-end">
          <dt className="mt-1.5 text-sm text-muted">{s.label}</dt>
          {/* Stat highlight: a permitted use of the brand gradient */}
          <dd
            className={cn(
              "bg-gradient-brand bg-clip-text font-semibold text-transparent tabular-nums",
              large ? "text-3xl xl:text-4xl" : "text-2xl sm:text-3xl",
            )}
          >
            <CountUp value={s.number} />
          </dd>
        </div>
      ))}
    </dl>
  );
}

function BuiltChip({ study }: { study: CaseStudySummary }) {
  const info = builtWithInfo(study.builtWith);
  if (!info) return null;
  return (
    <span className="inline-block rounded-full bg-brand-soft px-2.5 py-0.5 text-xs font-medium text-brand-ink">{info.chip}</span>
  );
}

function ReadMore({ client }: { client: string }) {
  return (
    <span className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-brand">
      Read the {client} story
      <ChevronRight
        aria-hidden
        className="size-4 transition-transform duration-(--dur-base) ease-standard group-hover:translate-x-1 group-active:translate-x-1"
        strokeWidth={1.75}
      />
    </span>
  );
}

/** The first story, wide: copy, a line of its quote and its before/after (or real screen) */
function Featured({ study, quote }: { study: CaseStudySummary; quote?: { text: string; name: string } }) {
  // Two lines of the quote, cut at a word
  const excerpt = quote?.text && quote.text.length > 150 ? `${quote.text.slice(0, 150).replace(/\s+\S*$/, "")}…` : quote?.text;
  return (
    <article className="spotlight group relative grid overflow-hidden rounded-surface border border-line bg-surface transition-colors duration-(--dur-base) hover:border-line-strong lg:grid-cols-12">
      <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-5 lg:p-12">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <p className="text-sm text-muted">
            <span className="font-medium text-ink">{study.client}</span>, {study.industry.toLowerCase()}
          </p>
          <BuiltChip study={study} />
        </div>
        <h3 className="mt-4 text-2xl font-semibold text-ink sm:text-3xl">
          <Link href={`/case-studies/${study.slug}`} className={stretched}>
            {study.headline}
          </Link>
        </h3>
        {excerpt && (
          // [TBC] Named testimonial is unverified (see TODO.md)
          <figure className="mt-6 flex gap-3">
            <Quote aria-hidden className="mt-1 size-4 shrink-0 text-brand" strokeWidth={1.75} />
            <div>
              <blockquote className="text-muted">
                <p>{excerpt}</p>
              </blockquote>
              {quote?.name && <figcaption className="mt-2 text-sm font-medium text-ink">{quote.name}</figcaption>}
            </div>
          </figure>
        )}
        <div className="mt-8">
          <Stats study={study} large />
        </div>
        <ReadMore client={study.client} />
      </div>
      <div className="px-6 pb-6 sm:px-10 sm:pb-10 lg:col-span-7 lg:py-12 lg:pl-0 lg:pr-12">
        <div className="shot-lift scroll-zoom">
          <CaseVisual study={study} />
        </div>
      </div>
    </article>
  );
}

function Card({ study, i }: { study: CaseStudySummary; i: number }) {
  return (
    <article
      className="scroll-rise spotlight group relative flex h-full flex-col overflow-hidden rounded-surface border border-line bg-white transition-colors duration-(--dur-base) hover:border-line-strong"
      style={{ "--rise-i": i % 3 } as CSSProperties}
    >
      <div className="border-b border-line bg-surface p-5 sm:p-6">
        <div className="shot-lift">
          <CaseVisual study={study} compact />
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <p className="text-sm text-muted">
            <span className="font-medium text-ink">{study.client}</span>, {study.industry.toLowerCase()}
          </p>
          <BuiltChip study={study} />
        </div>
        <h3 className="mt-3 flex-1 text-xl font-semibold text-ink">
          <Link href={`/case-studies/${study.slug}`} className={stretched}>
            {study.headline}
          </Link>
        </h3>
        <div className="mt-6">
          <Stats study={study} />
        </div>
        <ReadMore client={study.client} />
      </div>
    </article>
  );
}

export default function CaseStudies({
  listing,
  studies,
  lead,
}: {
  listing: CaseStudyListing;
  studies: CaseStudySummary[];
  /** The featured (first) study in full, for its quote */
  lead?: CaseStudyDocument | null;
}) {
  const [first] = studies;
  const built = builtSummary(studies);
  const facts = [businessCount(studies.length), built].filter(Boolean);
  const cards: GridCard[] = studies.map((s, i) => ({ slug: s.slug, group: groupOf(s), node: <Card study={s} i={i} /> }));
  const cta = { label: listing.cta.buttonLabel, href: listing.cta.href };

  return (
    <>
      <CaseHero id="case-studies-title" eyebrow={listing.eyebrow} headline={listing.headline} subhead={listing.subhead}>
        {studies.length > 0 && (
          <div className="enter mt-10 border-t border-white/15 pt-6" style={{ "--enter-delay": "340ms" } as CSSProperties}>
            <ul className="flex flex-col gap-2 text-sm text-on-navy-muted sm:flex-row sm:flex-wrap sm:gap-x-6">
              {facts.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            {/* Every client, by name: each one opens its story */}
            <ul aria-label="Client stories" className="mt-4 flex flex-wrap gap-x-8 gap-y-2">
              {studies.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/case-studies/${s.slug}`}
                    className="text-xl font-semibold tracking-[-0.01em] text-white underline decoration-white/0 decoration-2 underline-offset-[6px] transition-[text-decoration-color] duration-(--dur-base) hover:decoration-white/70 focus-visible:decoration-white/70 active:decoration-white/70 sm:text-2xl"
                  >
                    {s.client}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </CaseHero>

      <BeforeAfterLedger studies={studies} />

      {first && (
        <Section tone="surface" aria-labelledby="stories-title">
          <Heading level={2} id="stories-title" className="scroll-rise mb-10 max-w-[22ch] sm:mb-12">
            The full stories
          </Heading>
          <CaseStudyGrid
            featuredSlug={first.slug}
            featured={
              <Featured
                study={first}
                quote={lead?.slug === first.slug && lead.quoteText ? { text: lead.quoteText, name: lead.quoteName } : undefined}
              />
            }
            cards={cards}
            groups={groupsFor(studies)}
          />
        </Section>
      )}

      <Section aria-labelledby="routes-title">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <Heading level={2} id="routes-title" className="scroll-rise max-w-[18ch]">
              {notYourIndustry.title}
            </Heading>
            <p className="scroll-rise mt-4 text-lg text-muted">{notYourIndustry.body}</p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {notYourIndustry.routes.map((r, i) => (
              <li key={r.href} className="scroll-rise" style={{ "--rise-i": i } as CSSProperties}>
                <Link
                  href={r.href}
                  className="spotlight group flex h-full flex-col rounded-surface border border-line bg-white p-6 transition-colors duration-(--dur-base) hover:border-line-strong sm:p-8"
                >
                  <span className="text-xl font-semibold text-ink">{r.title}</span>
                  <span className="mt-2 flex-1 text-muted">{r.body}</span>
                  <ChevronRight
                    aria-hidden
                    className="mt-6 size-5 text-brand transition-transform duration-(--dur-base) ease-standard group-hover:translate-x-1 group-active:translate-x-1"
                    strokeWidth={1.75}
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <FAQ items={listingFaq} title="Questions about these projects" intro="Something else on your mind? Ask us on a call." cta={cta} />

      <ClosingCTA headline={listing.cta.headline || listingClosing.headline} sub={listing.cta.sub || listingClosing.sub} cta={cta} />
    </>
  );
}
