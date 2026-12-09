import type { CSSProperties } from "react";
import { Check } from "lucide-react";
import DemoFormCard from "@/components/landing/DemoFormCard";
import Shot from "@/components/products/Shot";
import { heroShotFor } from "@/components/products/shots";
import Button from "@/components/ui/Button";
import NavyHeroBackdrop from "@/components/ui/NavyHeroBackdrop";
import { Container, Section } from "@/components/ui/Section";
import { Heading, Text } from "@/components/ui/Typography";
import { cn } from "@/components/ui/cn";
import { company } from "@/data/company";
import { productExtras } from "@/data/productPages";
import { adLandings } from "@/data/seo";
import type { ProductDocument } from "@/lib/cms/types";

const delay = (ms: number) => ({ "--enter-delay": `${ms}ms` }) as CSSProperties;

/** The keyword H2 and its one-line intro, per product */
const included = {
  erp: {
    title: "Inventory management and payroll software, in one ERP",
    intro: "Start with the parts you need and switch on the rest as you grow.",
  },
  pos: {
    title: "What the POS system does at your counter",
    intro: "From the scan at the counter to the report at closing time.",
  },
} as const;

/**
 * Google Ads landing page for one product (/lp/erp, /lp/pos): the ad's headline as the
 * H1, one button above the fold that jumps to the form, the phone number in the header,
 * a short look at what's included, then the form. noindex: /products/<slug> is the
 * page for search.
 */
export default function AdLanding({ slug, product }: { slug: "erp" | "pos"; product: ProductDocument }) {
  const ad = adLandings[slug];
  const facts = productExtras[slug].facts;
  const items =
    slug === "erp"
      ? product.moduleGroups.map((g) => ({ id: g.id, title: g.title, body: g.intro }))
      : product.features.slice(0, 4).map((f) => ({ id: f.id, title: f.label || f.title, body: f.label ? f.title : f.body }));

  return (
    <>
      <section aria-labelledby="lp-title" className="relative isolate overflow-hidden bg-white">
        <NavyHeroBackdrop className="bottom-[22%] sm:bottom-[26%] lg:bottom-[30%]" />
        <Container className="pb-12 pt-10 sm:pb-14 sm:pt-14 lg:pb-16 lg:pt-20">
          <Heading level={1} size="1" id="lp-title" onNavy className="enter max-w-[20ch]">
            {ad.headline}
          </Heading>
          <p className="enter mt-5 max-w-[52ch] text-lg text-on-navy-muted sm:text-xl" style={delay(150)}>
            {ad.sub}
          </p>
          <div className="enter mt-8 flex flex-col gap-6" style={delay(280)}>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <Button href="#book" variant="inverse" size="lg">
                Book a free demo
              </Button>
              <p className="text-sm text-on-navy-muted">
                or call{" "}
                <a href={company.phoneHref} className="font-medium text-white underline underline-offset-4">
                  {company.phone}
                </a>
              </p>
            </div>
            <ul className="flex flex-col gap-2 text-sm text-on-navy-muted sm:flex-row sm:flex-wrap sm:gap-x-5">
              {facts.map((f) => (
                <li key={f} className="flex items-center gap-1.5">
                  <Check aria-hidden className="size-4 text-white" strokeWidth={2} />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </Container>
        <Container className="pb-section-sm">
          <div className="enter-shot mx-auto max-w-[65rem]" style={delay(400)}>
            <Shot shot={heroShotFor(slug, product.name)} priority sizes="(min-width: 1100px) 1040px, 100vw" />
          </div>
        </Container>
      </section>

      {items.length > 0 && (
        <Section tone="surface" aria-labelledby="lp-included-title">
          <div className="max-w-[40rem]">
            <Heading level={2} id="lp-included-title">
              {included[slug].title}
            </Heading>
            <Text className="mt-4 text-muted">{included[slug].intro}</Text>
          </div>
          <ul className={cn("mt-10 grid gap-4 sm:grid-cols-2", items.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4")}>
            {items.map((it) => (
              <li key={it.id} className="rounded-surface border border-line bg-white p-6">
                <h3 className="text-lg font-semibold text-ink">{it.title}</h3>
                <p className="mt-2 text-base text-muted">{it.body}</p>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <section id="book" aria-labelledby="book-title" className="scroll-mt-20 bg-white py-section-sm">
        <Container>
          <div className="mx-auto max-w-2xl">
            <Heading level={2} id="book-title">
              Book your free demo
            </Heading>
            <Text className="mt-3 text-muted">
              About 20 minutes on how you work today. Free, and no obligation.
            </Text>
            <div className="mt-8">
              <DemoFormCard choice={slug} from={`/lp/${slug}`} />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
