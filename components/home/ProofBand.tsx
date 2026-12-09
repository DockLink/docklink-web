import type { CSSProperties } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Typography";
import { featuredClients } from "@/data/clients";
import { companyStats } from "@/data/company";
import CountUp from "./CountUp";

// Figures come from data/company.ts only; unverified ones show without counting up.
const stats = [companyStats.projects, companyStats.clients, companyStats.countries];

const order = (i: number) => ({ "--i": i }) as CSSProperties;

/**
 * Social proof in one band: who we've worked with, then how much.
 *
 * Motion (one-shot, via data-reveal + components/motion/RevealOnce.tsx; styles in
 * globals.css under "Proof band"): client names fill from light grey to ink one after
 * another, and each divider between the figures draws downward as the figures count up.
 * Resting state is the finished look, so no-JS and reduced-motion visitors see it as-is.
 */
export default function ProofBand() {
  return (
    <section aria-labelledby="proof-title" className="border-y border-line bg-white">
      <Container>
        {/* Row 1: clients, each linking to its case study */}
        <div className="flex flex-col gap-5 py-8 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:py-10">
          <p className="text-sm text-muted lg:shrink-0">Trusted by businesses across Sri Lanka</p>
          <ul
            data-reveal=""
            className="grid grid-cols-2 gap-x-6 gap-y-4 sm:flex sm:flex-wrap sm:items-center sm:gap-x-12 lg:gap-x-16"
          >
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

        {/* Row 2: headline beside the figures */}
        <div className="grid gap-8 border-t border-line py-10 lg:grid-cols-12 lg:items-end lg:gap-12 lg:py-14">
          <Heading level={2} size="3" id="proof-title" className="max-w-[16ch] lg:col-span-4">
            Built for teams near and far
          </Heading>
          <dl data-reveal="" className="grid grid-cols-3 lg:col-span-8">
            {stats.map((s, i) => (
              <div key={s.label} className={i > 0 ? "relative pl-4 sm:pl-8" : "pr-4 sm:pr-8"}>
                {/* Divider: a drawn line rather than a border, so it can grow downward */}
                {i > 0 && <span aria-hidden className="proof-divider" style={order(i - 1)} />}
                <dt className="sr-only">{s.label}</dt>
                {/* Stat highlight: one of the three permitted uses of the brand gradient */}
                <dd className="bg-gradient-brand bg-clip-text text-4xl font-semibold tracking-[-0.035em] text-transparent sm:text-5xl lg:text-6xl">
                  {s.verified ? <CountUp value={s.value} /> : s.value}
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
  );
}
