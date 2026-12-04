import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { Check, ChevronRight } from "lucide-react";
import ProductIcon from "@/components/icons/ProductIcon";
import Button from "@/components/ui/Button";
import HeroStage from "@/components/ui/HeroStage";
import { Container } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Typography";
import { cn } from "@/components/ui/cn";
import Shot from "./Shot";
import type { ShotSpec } from "./shots";

const delay = (ms: number) => ({ "--enter-delay": `${ms}ms` }) as CSSProperties;

type Props = {
  icon: string;
  name: string;
  headline: string;
  subhead: string;
  ctaLabel: string;
  ctaHref: string;
  shot: ShotSpec;
  /** Breadcrumb parent: Products or Services */
  parent?: { label: string; href: string };
  secondary?: { label: string; href: string };
  /** Small tag after the name, e.g. "Flagship" */
  badge?: string;
  /** Up to three short facts under the actions, like the home hero's promises */
  facts?: string[];
  /**
   * navy: the product pages. Opens like the home hero, with the screenshot
   * landing across the navy band's lower edge. white: the service pages.
   */
  tone?: "white" | "navy";
  /** Navy tone only: decoration placed around the screenshot (positioned against its box) */
  around?: ReactNode;
};

function Breadcrumb({ icon, name, parent, badge, onNavy }: Pick<Props, "icon" | "name" | "badge"> & {
  parent: { label: string; href: string };
  onNavy: boolean;
}) {
  return (
    <nav aria-label="Breadcrumb" className="enter">
      <ol className={cn("flex items-center gap-1.5 text-sm", onNavy ? "text-on-navy-muted" : "text-muted")}>
        <li>
          <Link
            href={parent.href}
            className={cn(
              "transition-colors duration-(--dur-fast)",
              onNavy ? "hover:text-white active:text-white" : "hover:text-ink active:text-ink",
            )}
          >
            {parent.label}
          </Link>
        </li>
        <li aria-hidden>
          <ChevronRight className="size-3.5" strokeWidth={1.75} />
        </li>
        <li aria-current="page" className={cn("flex items-center gap-1.5 font-medium", onNavy ? "text-white" : "text-ink")}>
          <ProductIcon name={icon} className={cn("size-4", onNavy ? "text-blue-300" : "text-brand")} />
          {name}
          {badge && (
            <span className="ml-1 rounded-full bg-brand-soft px-2 py-0.5 text-xs font-medium text-brand-ink">{badge}</span>
          )}
        </li>
      </ol>
    </nav>
  );
}

/**
 * Product or service page hero: where you are, the headline and actions, then the product.
 * Its one load moment matches the home hero: copy rises in, then the screenshot tilts up and settles.
 */
export default function ProductHero({
  icon,
  name,
  headline,
  subhead,
  ctaLabel,
  ctaHref,
  shot,
  parent = { label: "Products", href: "/products" },
  secondary = { label: "Compare products", href: "/products" },
  badge,
  facts = [],
  tone = "white",
  around,
}: Props) {
  if (tone === "white") {
    return (
      <section aria-labelledby="product-title" className="relative overflow-hidden bg-white">
        <Container className="pb-12 pt-10 sm:pb-16 sm:pt-14 lg:pt-16">
          <Breadcrumb icon={icon} name={name} parent={parent} badge={badge} onNavy={false} />
          <Heading level={1} size="1" id="product-title" className="enter mt-6 max-w-[20ch]" style={delay(80)}>
            {headline}
          </Heading>
          <p className="enter mt-5 max-w-[52ch] text-lg text-muted sm:text-xl" style={delay(220)}>
            {subhead}
          </p>
          <div className="enter mt-8 flex flex-wrap gap-3" style={delay(340)}>
            <Button href={ctaHref} size="lg">
              {ctaLabel}
            </Button>
            <Button href={secondary.href} variant="secondary" size="lg">
              {secondary.label}
            </Button>
          </div>
        </Container>

        <HeroStage delayMs={440} innerClassName={shot.phone ? "max-w-[24rem]" : undefined}>
          <Shot shot={shot} priority />
        </HeroStage>
      </section>
    );
  }

  return (
    <section aria-labelledby="product-title" className="relative isolate overflow-hidden bg-white">
      {/* The navy band: the hero gradient, ending partway down the screenshot so the shot
          sits across its edge. Phone shots are tall, so their band ends higher up the shot. */}
      <div
        aria-hidden
        className={cn(
          "absolute inset-x-0 top-0 -z-10 overflow-hidden bg-gradient-hero",
          shot.phone ? "bottom-[38%] lg:bottom-[34%]" : "bottom-[22%] sm:bottom-[26%] lg:bottom-[30%]",
        )}
      >
        {/* Spreadsheet grid, faint, like the closing band */}
        <div className="bg-grid-ledger absolute inset-0 text-white opacity-[0.06] [mask-image:radial-gradient(70%_80%_at_85%_20%,black,transparent)]" />
        {/* The DocLink gear, large and faint at the edge: the home hero's mark */}
        {/* eslint-disable-next-line @next/next/no-img-element -- decorative, CSS-sized; next/image adds nothing */}
        <img
          src="/hero/doclink-mark.png"
          alt=""
          width={1280}
          height={1160}
          decoding="async"
          className="absolute -right-40 -top-24 w-[34rem] max-w-none opacity-[0.07] lg:-right-24 lg:w-[40rem]"
        />
      </div>

      <Container className="pb-12 pt-10 sm:pb-14 sm:pt-14 lg:pb-16 lg:pt-20">
        <Breadcrumb icon={icon} name={name} parent={parent} badge={badge} onNavy />
        <Heading level={1} size="1" id="product-title" onNavy className="enter mt-6 max-w-[18ch]" style={delay(80)}>
          {headline}
        </Heading>
        <p className="enter mt-5 max-w-[52ch] text-lg text-on-navy-muted sm:text-xl" style={delay(220)}>
          {subhead}
        </p>
        <div className="enter mt-8 flex flex-col gap-6" style={delay(340)}>
          <div className="flex flex-wrap gap-3">
            <Button href={ctaHref} variant="inverse" size="lg">
              {ctaLabel}
            </Button>
            <Button href={secondary.href} variant="inverseOutline" size="lg">
              {secondary.label}
            </Button>
          </div>
          {facts.length > 0 && (
            <ul className="flex flex-col gap-2 text-sm text-on-navy-muted sm:flex-row sm:flex-wrap sm:gap-x-5">
              {facts.map((f) => (
                <li key={f} className="flex items-center gap-1.5">
                  <Check aria-hidden className="size-4 text-white" strokeWidth={2} />
                  {f}
                </li>
              ))}
            </ul>
          )}
        </div>
      </Container>

      <Container className="pb-section-sm">
        <div className={cn("relative mx-auto", shot.phone ? "max-w-[17rem] sm:max-w-[18rem]" : "max-w-[65rem]")}>
          {/* Same tilt-up-and-settle as the home stage, then it flattens as you scroll */}
          <div className="hero-shot-tilt">
            <div className="enter-shot" style={delay(440)}>
              <Shot shot={shot} priority sizes={shot.phone ? "288px" : "(min-width: 1100px) 1040px, 100vw"} />
            </div>
          </div>
          {around}
        </div>
      </Container>
    </section>
  );
}
