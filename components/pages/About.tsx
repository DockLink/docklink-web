import { existsSync } from "node:fs";
import path from "node:path";
import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, CalendarDays, ChevronRight, MapPin } from "lucide-react";
import Milestones from "@/components/about/Milestones";
import CaseHero from "@/components/case-studies/CaseHero";
import ClosingCTA from "@/components/home/ClosingCTA";
import CountUp from "@/components/home/CountUp";
import Statement from "@/components/home/Statement";
import Button from "@/components/ui/Button";
import { Container, Section } from "@/components/ui/Section";
import { Heading, Text } from "@/components/ui/Typography";
import { cn } from "@/components/ui/cn";
import { aboutAnswer, aboutProblem, commitments } from "@/data/aboutPage";
import { featuredClients } from "@/data/clients";
import { company, companyStats } from "@/data/company";
import { productLinks, serviceLinks } from "@/data/navigation";
import { initials, team } from "@/data/team";
import { contactHref } from "@/lib/contact";

const rise = (i: number) => ({ "--rise-i": i }) as CSSProperties;
const order = (i: number) => ({ "--i": i }) as CSSProperties;

// Shown only once the file exists, so there's never a "photo needed" box on the live page
const TEAM_PHOTO = "/about/team.jpg";
const hasTeamPhoto = existsSync(path.join(process.cwd(), "public", TEAM_PHOTO));

// Only confirmed figures (services stats, 4 Dec 2026). Clients and countries return once confirmed.
const stats = [
  { value: companyStats.projects.value, label: "Projects delivered" },
  { value: companyStats.years.value, label: "Years building for Sri Lankan businesses" },
  { value: companyStats.uptime.value, label: "Uptime on the platforms we host" },
];

const talk = { label: "Talk to us", href: contactHref({ from: "/about" }) };

/** One row of "what we make": product or service, with its one-line benefit */
function MakeRow({ item, i }: { item: (typeof productLinks)[number]; i: number }) {
  const Icon = item.icon;
  return (
    <li className="scroll-rise border-b border-line" style={rise(i)}>
      <Link href={item.href} className="service-row group -mx-3 flex items-center gap-4 rounded-surface px-3 py-5">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-control bg-brand-soft text-brand transition-colors duration-(--dur-base) group-hover:bg-brand group-hover:text-white group-active:bg-brand group-active:text-white">
          <Icon aria-hidden className="size-5" strokeWidth={1.75} />
        </span>
        <div className="min-w-0 flex-1">
          <h4 className="text-lg font-semibold text-ink">{item.name}</h4>
          <p className="mt-0.5 text-sm text-muted">{item.benefit}</p>
        </div>
        <ChevronRight
          aria-hidden
          className="size-5 shrink-0 text-subtle transition-[color,transform] duration-(--dur-base) ease-standard group-hover:translate-x-0.5 group-hover:text-brand group-active:translate-x-0.5 group-active:text-brand"
          strokeWidth={1.75}
        />
      </Link>
    </li>
  );
}

/**
 * About: who we are, and why that matters to you. Every section ends in a route to
 * what we've built or what we sell, so the page is never a dead end.
 */
export default function About() {
  return (
    <>
      {/* ── 1. Hero ──────────────────────────────────────────────────── */}
      <CaseHero
        id="about-title"
        eyebrow="About DocLink"
        headline="Built for businesses where the owner is still the system"
        subhead={`A software company in Colombo, building ERP, POS and custom software for Sri Lankan SMEs since ${company.founded}.`}
        meta={[
          { icon: CalendarDays, label: "Founded", value: `Est. ${company.founded}` },
          { icon: MapPin, label: "Based in", value: `${company.address.city}, ${company.address.country}` },
          { icon: Building2, label: "What we do", value: "ERP, POS and custom builds" },
        ]}
      >
        <div className="enter mt-10 flex flex-wrap gap-3" style={{ "--enter-delay": "440ms" } as CSSProperties}>
          <Button href="/case-studies" variant="inverse" size="lg">
            See what we&apos;ve built
          </Button>
          <Button href={talk.href} variant="inverseOutline" size="lg">
            {talk.label}
          </Button>
        </div>
      </CaseHero>

      {/* ── 2. Why we exist ──────────────────────────────────────────── */}
      <Statement problem={aboutProblem} answer={aboutAnswer} label="Why we exist" />

      {/* ── 3. How we got here ───────────────────────────────────────── */}
      <Section tone="surface" aria-labelledby="story-title">
        <div className="scroll-rise grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-6">
            <p className="text-sm font-medium text-brand">Our story</p>
            <Heading level={2} id="story-title" className="mt-3 max-w-[18ch]">
              How we got here
            </Heading>
          </div>
          <div className="space-y-4 text-base text-muted lg:col-span-6">
            <p>
              DocLink started in Colombo after years of watching capable, growing businesses hit the same wall: everything
              that mattered lived in the owner&apos;s head, a few spreadsheets and a WhatsApp group.
            </p>
            <p>
              So we build software around how those businesses already work, set it up in weeks, and stay to support it.{" "}
              {companyStats.projects.value} projects later, that&apos;s still the job.
            </p>
          </div>
        </div>
        <div className="mt-14 sm:mt-16">
          <Milestones />
        </div>
      </Section>

      {/* ── 4. Why Sri Lankan SMEs ───────────────────────────────────── */}
      <Section aria-labelledby="why-title">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="scroll-rise lg:sticky lg:top-28">
              <p className="text-sm font-medium text-brand">Why Sri Lankan SMEs</p>
              <Heading level={2} id="why-title" className="mt-3 max-w-[18ch]">
                The businesses big software forgot
              </Heading>
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="scroll-rise space-y-5 text-lg text-muted">
              <p>
                Most business software assumes a company that&apos;s already digital, with someone in-house to set it up. In
                a growing Sri Lankan business the owner is often the accountant, the sales manager and the stock controller
                too, and payroll runs on a spreadsheet someone built years ago.
              </p>
              <p>
                That isn&apos;t a failing of the business. It&apos;s a gap in the software. We fill it with systems built
                around the way you already work, priced for a business your size.
              </p>
            </div>

            <ul className="mt-10 grid gap-4 sm:grid-cols-3">
              {commitments.map(({ icon: Icon, title, sub, proof }, i) => (
                <li
                  key={title}
                  className="scroll-rise spotlight group flex flex-col rounded-surface border border-line bg-white p-5 transition-colors duration-(--dur-base) hover:border-line-strong"
                  style={rise(i)}
                >
                  <span className="flex size-10 items-center justify-center rounded-control bg-brand-soft text-brand transition-colors duration-(--dur-base) ease-standard group-hover:bg-brand group-hover:text-white group-active:bg-brand group-active:text-white">
                    <Icon aria-hidden className="size-5" strokeWidth={1.75} />
                  </span>
                  <h3 className="mt-4 font-semibold text-ink">{title}</h3>
                  <p className="mt-1 flex-1 text-sm text-muted">{sub}</p>
                  <p className="mt-4 border-t border-line pt-3 text-sm font-medium text-brand">{proof}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* ── 5. What we make ──────────────────────────────────────────── */}
      <Section tone="surface" aria-labelledby="make-title">
        <div className="scroll-rise max-w-2xl">
          <p className="text-sm font-medium text-brand">What we make</p>
          <Heading level={2} id="make-title" className="mt-3">
            Three products, and anything else you need built
          </Heading>
        </div>
        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-12">
          <div>
            <h3 className="text-sm font-medium text-ink">
              <Link href="/products" className="hover:text-brand active:text-brand">
                Products
              </Link>
            </h3>
            <ul className="mt-3 border-t border-line">
              {productLinks.map((p, i) => (
                <MakeRow key={p.href} item={p} i={i} />
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-medium text-ink">
              <Link href="/services" className="hover:text-brand active:text-brand">
                Custom builds
              </Link>
            </h3>
            <ul className="mt-3 border-t border-line">
              {serviceLinks.map((s, i) => (
                <MakeRow key={s.href} item={s} i={i} />
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* ── 6. Proof: who we've worked with, and the confirmed figures ── */}
      <section aria-labelledby="proof-title" className="border-b border-line bg-white">
        <Container>
          <div className="flex flex-col gap-5 py-8 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:py-10">
            <p className="text-sm text-muted lg:shrink-0">Some of the businesses we work with</p>
            <ul data-reveal="" className="grid grid-cols-2 gap-x-6 gap-y-4 sm:flex sm:flex-wrap sm:items-center sm:gap-x-12 lg:gap-x-16">
              {featuredClients.map((c, i) => (
                <li key={c.name}>
                  <Link href={`/case-studies/${c.caseStudy}`} className="proof-client" style={order(i)}>
                    {c.name}
                    <span className="sr-only">: read the case study</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid gap-8 border-t border-line py-10 lg:grid-cols-12 lg:items-end lg:gap-12 lg:py-14">
            <div className="lg:col-span-4">
              <Heading level={2} size="3" id="proof-title" className="max-w-[16ch]">
                Since {company.founded}
              </Heading>
              <Link
                href="/case-studies"
                className="group mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-brand"
              >
                Read the case studies
                <ArrowRight aria-hidden className="size-4 transition-transform duration-(--dur-base) group-hover:translate-x-0.5" strokeWidth={1.75} />
              </Link>
            </div>
            <dl data-reveal="" className="grid grid-cols-3 lg:col-span-8">
              {stats.map((s, i) => (
                <div key={s.label} className={i > 0 ? "relative pl-4 sm:pl-8" : "pr-4 sm:pr-8"}>
                  {i > 0 && <span aria-hidden className="proof-divider" style={order(i - 1)} />}
                  <dt className="sr-only">{s.label}</dt>
                  {/* Stat highlight: a permitted use of the brand gradient */}
                  <dd className="bg-gradient-brand bg-clip-text text-4xl font-semibold tracking-[-0.035em] text-transparent sm:text-5xl lg:text-6xl">
                    <CountUp value={s.value} />
                  </dd>
                  <dd aria-hidden className="mt-2 text-sm text-muted">
                    {s.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      {/* ── 7. The team ──────────────────────────────────────────────── */}
      <Section aria-labelledby="team-title">
        <div className="scroll-rise grid gap-4 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-brand">Leadership</p>
            <Heading level={2} id="team-title" className="mt-3">
              {team.length > 1 ? "The people you'll work with" : "Who leads DocLink"}
            </Heading>
          </div>
          <Text className="text-muted lg:col-span-5">
            No account managers in between. The people who scope your project are the ones who build and support it.
          </Text>
        </div>

        {hasTeamPhoto && (
          <div className="scroll-zoom mt-12 overflow-hidden rounded-surface">
            <Image
              src={TEAM_PHOTO}
              alt={`The ${company.name} team`}
              width={1600}
              height={900}
              sizes="(min-width: 1200px) 1168px, 100vw"
              className="aspect-[16/9] w-full object-cover"
            />
          </div>
        )}

        <ul className={cn("mt-12 grid gap-4 md:gap-6", team.length > 1 ? "sm:grid-cols-2 lg:grid-cols-4" : "max-w-md")}>
          {team.map((member, i) => (
            <li
              key={member.name}
              className="scroll-rise spotlight group flex flex-col rounded-surface border border-line bg-white p-6 transition-colors duration-(--dur-base) hover:border-line-strong"
              style={rise(i)}
            >
              {member.photo ? (
                <Image src={member.photo} alt={`Photo of ${member.name}`} width={112} height={112} className="size-14 rounded-full object-cover" />
              ) : (
                <span
                  aria-hidden
                  className="flex size-14 items-center justify-center rounded-full bg-navy text-base font-semibold text-white transition-[background-color,transform] duration-(--dur-slow) ease-standard group-hover:-translate-y-0.5 group-hover:bg-brand group-active:-translate-y-0.5 group-active:bg-brand"
                >
                  {initials(member.name)}
                </span>
              )}
              <h3 className="mt-6 font-semibold text-ink">{member.name}</h3>
              <p className="mt-0.5 text-sm font-medium text-brand">{member.role}</p>
              {member.bio && <p className="mt-3 flex-1 text-sm text-muted">{member.bio}</p>}
              {member.linkedin && (
                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex min-h-11 items-center text-sm font-medium text-ink-2 hover:text-brand active:text-brand"
                >
                  LinkedIn<span className="sr-only">: {member.name}</span>
                </a>
              )}
            </li>
          ))}
        </ul>
      </Section>

      {/* ── 8. Closing ───────────────────────────────────────────────── */}
      <ClosingCTA
        headline="Tell us what you're running on today"
        sub="We'll tell you honestly whether we can help."
        cta={talk}
      />
    </>
  );
}
