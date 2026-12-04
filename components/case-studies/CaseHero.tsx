import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { ChevronRight, type LucideIcon } from "lucide-react";
import NavyHeroBackdrop from "@/components/ui/NavyHeroBackdrop";
import { Container } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Typography";
import { cn } from "@/components/ui/cn";

const delay = (ms: number) => ({ "--enter-delay": `${ms}ms` }) as CSSProperties;

export type CaseHeroMeta = { icon: LucideIcon; label: string; value: string };

/**
 * Navy hero for the case studies (listing and each story), matching the product and
 * service heroes: copy rises in, then the visual tilts up and settles across the band's
 * lower edge. Without a visual the band fills the whole hero.
 */
export default function CaseHero({
  id = "case-title",
  parent,
  eyebrow,
  headline,
  subhead,
  meta = [],
  link,
  children,
  visual,
}: {
  id?: string;
  /** Breadcrumb: parent link, then the current page's name */
  parent?: { label: string; href: string; current: string };
  /** Shown instead of a breadcrumb, e.g. on the listing */
  eyebrow?: string;
  headline: string;
  subhead: string;
  /** Short facts under the subhead (industry, location, launched) */
  meta?: CaseHeroMeta[];
  /** A pill link after the facts, e.g. "Built on DocLink ERP" */
  link?: { label: string; href: string };
  /** Extra content under the copy, e.g. the client names on the listing */
  children?: ReactNode;
  /** The diagram or screenshot that sits across the band's lower edge */
  visual?: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="relative isolate overflow-hidden bg-white">
      <NavyHeroBackdrop className={visual ? "bottom-[20%] sm:bottom-[24%] lg:bottom-[28%]" : "bottom-0"} />

      <Container className={cn("pt-10 sm:pt-14 lg:pt-20", visual ? "pb-12 sm:pb-14 lg:pb-16" : "pb-section-sm")}>
        {parent ? (
          <nav aria-label="Breadcrumb" className="enter">
            <ol className="flex items-center gap-1.5 text-sm text-on-navy-muted">
              <li>
                <Link href={parent.href} className="transition-colors duration-(--dur-fast) hover:text-white active:text-white">
                  {parent.label}
                </Link>
              </li>
              <li aria-hidden>
                <ChevronRight className="size-3.5" strokeWidth={1.75} />
              </li>
              <li aria-current="page" className="font-medium text-white">
                {parent.current}
              </li>
            </ol>
          </nav>
        ) : (
          eyebrow && <p className="enter text-sm font-medium text-blue-300">{eyebrow}</p>
        )}

        <Heading level={1} size="1" id={id} onNavy className="enter mt-6 max-w-[20ch]" style={delay(80)}>
          {headline}
        </Heading>
        <p className="enter mt-5 max-w-[56ch] text-lg text-on-navy-muted sm:text-xl" style={delay(220)}>
          {subhead}
        </p>

        {(meta.length > 0 || link) && (
          <div className="enter mt-8 flex flex-wrap items-center gap-x-8 gap-y-4" style={delay(340)}>
            {meta.length > 0 && (
              <dl className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
                {meta.map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-center gap-2">
                    <Icon aria-hidden className="size-4 text-blue-300" strokeWidth={1.75} />
                    <dt className="sr-only">{label}</dt>
                    <dd className="text-on-navy-muted">{value}</dd>
                  </div>
                ))}
              </dl>
            )}
            {link && (
              <Link
                href={link.href}
                className="group inline-flex min-h-9 items-center gap-1 rounded-full bg-white/10 px-3.5 text-sm font-medium text-white ring-1 ring-white/15 transition-colors duration-(--dur-fast) hover:bg-white/15 active:bg-white/15"
              >
                {link.label}
                <ChevronRight
                  aria-hidden
                  className="size-4 transition-transform duration-(--dur-base) ease-standard group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                />
              </Link>
            )}
          </div>
        )}

        {children}
      </Container>

      {visual && (
        <Container className="pb-section-sm">
          <div className="relative mx-auto max-w-[65rem]">
            {/* Same tilt-up-and-settle as the product heroes, flattening as you scroll */}
            <div className="hero-shot-tilt">
              <div className="enter-shot" style={delay(440)}>
                {visual}
              </div>
            </div>
          </div>
        </Container>
      )}
    </section>
  );
}
