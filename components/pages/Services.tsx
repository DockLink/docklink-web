import type { CSSProperties } from "react";
import Link from "next/link";
import { Check, ChevronRight } from "lucide-react";
import ClosingCTA from "@/components/home/ClosingCTA";
import CountUp from "@/components/home/CountUp";
import FAQ from "@/components/home/FAQ";
import ProductIcon from "@/components/icons/ProductIcon";
import Shot from "@/components/products/Shot";
import { heroShotFor } from "@/components/products/shots";
import ProcessTimeline from "@/components/services/ProcessTimeline";
import ServiceCaseCards from "@/components/services/ServiceCaseCards";
import HeroFan from "@/components/services/HeroFan";
import ServiceFork from "@/components/services/ServiceFork";
import Button from "@/components/ui/Button";
import { Container, Section } from "@/components/ui/Section";
import { Heading, Text } from "@/components/ui/Typography";
import { cn } from "@/components/ui/cn";
import {
  engagement,
  fork,
  listingFacts,
  listingFaq,
  quoteCta,
  serviceExtras,
  stackGroups,
} from "@/data/servicePages";
import type { CaseStudySummary, ServiceListing, ServiceSlug, ServiceSummary } from "@/lib/cms/types";
import { withContactContext } from "@/lib/contact";

const pageCta = { label: quoteCta.label, href: withContactContext(quoteCta.href, { from: "/services" }) };

const delay = (ms: number) => ({ "--enter-delay": `${ms}ms` }) as CSSProperties;

/** CMS call-to-action labels may still carry a trailing arrow from the old design */
const clean = (label: string) => label.replace(/\s*[→>]+\s*$/, "");

/** Stretched link: makes the whole panel clickable with a single focus stop */
const stretched =
  "after:absolute after:inset-0 after:z-10 after:rounded-surface focus-visible:outline-none " +
  "focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-brand";

/** One discipline: what it is, what you walk away with, and its screen */
function Discipline({ service, wide }: { service: ServiceSummary; wide?: boolean }) {
  const shot = heroShotFor(service.slug, service.name);
  const points = serviceExtras[service.slug as ServiceSlug]?.points ?? [];
  return (
    <article
      className={cn(
        "scroll-rise spotlight group relative flex h-full flex-col overflow-hidden rounded-surface border border-line bg-white transition-colors duration-(--dur-base) hover:border-line-strong",
        wide && "lg:grid lg:grid-cols-12",
      )}
    >
      <div className={cn("flex flex-col p-6 sm:p-10", wide && "justify-center lg:col-span-5 lg:p-12")}>
        <div className="flex flex-wrap items-center gap-3">
          <span className="flex size-12 items-center justify-center rounded-control bg-brand text-white transition-transform duration-(--dur-slow) ease-standard group-hover:-rotate-6">
            <ProductIcon name={service.icon} className="size-6" />
          </span>
          {service.flagship && (
            <span className="rounded-full bg-brand-soft px-2.5 py-1 text-xs font-medium text-brand-ink">Flagship</span>
          )}
        </div>
        <h3 className={cn("mt-6 font-semibold text-ink", wide ? "text-3xl sm:text-4xl" : "text-2xl sm:text-3xl")}>
          <Link href={`/services/${service.slug}`} className={stretched}>
            {service.name}
          </Link>
        </h3>
        <p className="mt-3 max-w-[48ch] text-base text-muted sm:text-lg">{service.listingDesc}</p>
        {points.length > 0 && (
          <ul className="mt-6 space-y-2.5">
            {points.map((p) => (
              <li key={p} className="flex gap-3 text-base text-ink-2">
                <Check aria-hidden className="mt-1 size-4 shrink-0 text-brand" strokeWidth={2} />
                {p}
              </li>
            ))}
          </ul>
        )}
        <span className="mt-8 inline-flex items-center gap-1 text-sm font-medium text-brand">
          {clean(service.listingCta)}
          <ChevronRight
            aria-hidden
            className="size-4 transition-transform duration-(--dur-base) ease-standard group-hover:translate-x-1 group-active:translate-x-1"
            strokeWidth={1.75}
          />
        </span>
      </div>
      <div
        className={cn(
          "flex flex-1 items-center bg-surface px-6 pt-8 sm:px-10",
          shot.phone ? "pb-8" : "pb-6 sm:pb-10",
          wide && "lg:col-span-7 lg:py-12 lg:pl-10 lg:pr-12",
        )}
      >
        {/* Desktop screens wipe in from the top; the phone rises out of its card (globals.css) */}
        <div className={cn("shot-lift w-full", shot.phone ? "phone-rise" : "shot-wipe")}>
          <Shot shot={shot} sizes={wide ? "(min-width: 1024px) 640px, 100vw" : "(min-width: 768px) 540px, 100vw"} />
        </div>
      </div>
    </article>
  );
}

/**
 * All services. The navy hero states the offer; the fork is the page's one
 * bold moment (product or custom?); then the three disciplines, how every
 * project runs, what we build with, proof, questions and the close.
 */
export default function Services({
  listing,
  services,
  cases,
}: {
  listing: ServiceListing;
  services: ServiceSummary[];
  /** Published case studies built as custom work */
  cases: CaseStudySummary[];
}) {
  const flagship = services.find((s) => s.flagship) ?? null;
  const rest = services.filter((s) => s.id !== flagship?.id);

  return (
    <>
      <section aria-labelledby="services-title" className="relative isolate overflow-hidden bg-gradient-hero">
        <div
          aria-hidden
          className="bg-grid-ledger absolute inset-0 -z-10 text-white opacity-[0.06] [mask-image:radial-gradient(70%_80%_at_85%_20%,black,transparent)]"
        />
        {/* eslint-disable-next-line @next/next/no-img-element -- decorative, CSS-sized; next/image adds nothing */}
        <img
          aria-hidden
          src="/hero/doclink-mark.png"
          alt=""
          width={1280}
          height={1160}
          decoding="async"
          className="absolute -right-40 -top-24 -z-10 w-[34rem] max-w-none opacity-[0.07] lg:-right-16 lg:w-[42rem]"
        />
        <Container className="grid items-center gap-12 pb-14 pt-12 sm:pb-16 sm:pt-16 lg:grid-cols-12 lg:pb-20 lg:pt-24">
          <div className="lg:col-span-7">
            <Heading level={1} size="1" id="services-title" onNavy className="enter max-w-[18ch]">
              {listing.headline}
            </Heading>
            <p className="enter mt-5 max-w-[52ch] text-lg text-on-navy-muted sm:text-xl" style={delay(150)}>
              {listing.subhead}
            </p>
            <div className="enter mt-8 flex flex-col gap-6" style={delay(260)}>
              <div className="flex flex-wrap gap-3">
                <Button href={withContactContext(listing.cta.href || quoteCta.href, { from: "/services" })} variant="inverse" size="lg">
                  {quoteCta.label}
                </Button>
              </div>
              {/* [TBC] see data/servicePages.ts */}
              <ul className="flex flex-col gap-2 text-sm text-on-navy-muted sm:flex-row sm:flex-wrap sm:gap-x-5">
                {listingFacts.map((f) => (
                  <li key={f} className="flex items-center gap-1.5">
                    <Check aria-hidden className="size-4 text-white" strokeWidth={2} />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            {/* Straight to a service, for visitors who already know what they need */}
            {/* Each link rises in after the one before */}
            <ul className="mt-10 flex flex-wrap gap-3" aria-label="Services">
              {services.map((s, i) => (
                <li key={s.slug} className="enter" style={delay(380 + i * 90)}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="inline-flex h-12 items-center gap-2.5 rounded-control border border-white/20 bg-white/5 pl-3 pr-4 text-base font-medium text-white backdrop-blur-sm transition-colors duration-(--dur-fast) hover:border-white/50 hover:bg-white/10 active:bg-white/10"
                  >
                    <ProductIcon name={s.icon} className="size-5 text-blue-200" />
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="hidden lg:col-span-5 lg:block">
            <HeroFan />
          </div>
        </Container>
      </section>

      <ServiceFork title={fork.title} sub={fork.sub} product={fork.product} custom={fork.custom} />

      {services.length > 0 && (
        <Section tone="surface" id="disciplines" aria-labelledby="disciplines-title" className="scroll-mt-20">
          <div className="scroll-rise grid gap-4 lg:grid-cols-12 lg:items-end lg:gap-12">
            <Heading level={2} id="disciplines-title" className="max-w-[18ch] lg:col-span-7">
              What we build
            </Heading>
            <Text className="text-muted lg:col-span-5">
              Three kinds of project, one team. Every screen below is an example made for this page, not a client&apos;s
              system.
            </Text>
          </div>
          <div className="mt-10 grid gap-4 sm:mt-14 md:gap-6">
            {flagship && <Discipline service={flagship} wide />}
            {rest.length > 0 && (
              <div className="grid gap-4 md:grid-cols-2 md:gap-6">
                {rest.map((s) => (
                  <Discipline key={s.slug} service={s} />
                ))}
              </div>
            )}
          </div>
        </Section>
      )}

      <ProcessTimeline
        tone="white"
        eyebrow=""
        headline={engagement.headline}
        sub={engagement.sub}
        steps={engagement.steps}
      >
        {/* [TBC] see data/servicePages.ts */}
        <div className="scroll-rise mt-14 grid gap-6 rounded-surface border border-line bg-surface p-6 sm:mt-16 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-4">
            <h3 className="text-xl font-semibold text-ink">What the proposal puts in writing</h3>
            <p className="mt-2 text-base text-muted">Before a single line of code, so there are no surprises later.</p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-8">
            {engagement.inWriting.map((w) => (
              <li key={w} className="flex gap-3 text-base text-ink-2">
                <Check aria-hidden className="mt-1 size-4 shrink-0 text-brand" strokeWidth={2} />
                {w}
              </li>
            ))}
          </ul>
        </div>
      </ProcessTimeline>

      <Section tone="surface" aria-labelledby="stack-title">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="scroll-rise lg:col-span-4">
            <Heading level={2} id="stack-title" className="max-w-[14ch]">
              Built with
            </Heading>
            <Text className="mt-4 text-muted">
              Well-known, well-supported tools, so any good developer can pick up the code after us.
            </Text>
          </div>
          {/* Chips light up one after another as the block comes into view (data-reveal) */}
          <dl data-reveal="" className="grid gap-8 sm:grid-cols-3 lg:col-span-8">
            {stackGroups.map((g, gi) => (
              <div key={g.label}>
                <dt className="text-sm font-medium text-ink">{g.label}</dt>
                <dd className="mt-3">
                  <ul className="flex flex-wrap gap-2">
                    {g.items.map((t, i) => (
                      <li key={t} className="service-chip" style={{ "--i": gi * 4 + i } as CSSProperties}>
                        {t}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      {listing.stats.length > 0 && (
        <section aria-label="Delivery at a glance" className="border-b border-line bg-white">
          <Container>
            {/* Figures confirmed on 4 Dec 2026 */}
            <dl className="grid grid-cols-2 lg:grid-cols-4">
              {listing.stats.map((s, i) => (
                <div
                  key={s.id}
                  className={[
                    "py-8 sm:py-10",
                    i % 2 === 1 ? "border-l border-line pl-4 sm:pl-8" : "pr-4 sm:pr-8",
                    i > 1 ? "border-t border-line lg:border-t-0" : "",
                    i === 2 ? "lg:border-l lg:pl-8" : "",
                  ].join(" ")}
                >
                  <dt className="sr-only">{s.label}</dt>
                  {/* Stat highlight: a permitted use of the brand gradient */}
                  <dd className="bg-gradient-brand bg-clip-text text-4xl font-semibold text-transparent sm:text-5xl">
                    <CountUp value={s.value} />
                  </dd>
                  <dd aria-hidden className="mt-2 text-sm text-muted">
                    {s.label}
                  </dd>
                </div>
              ))}
            </dl>
          </Container>
        </section>
      )}

      <ServiceCaseCards title="What we've built for clients" cases={cases} />

      <FAQ
        items={listingFaq}
        title="Questions before you start"
        intro="Something else on your mind? Ask us on a call."
        cta={pageCta}
      />

      <ClosingCTA
        headline={listing.cta.headline}
        sub={listing.cta.sub}
        cta={{ label: quoteCta.label, href: withContactContext(listing.cta.href || quoteCta.href, { from: "/services" }) }}
      />
    </>
  );
}
