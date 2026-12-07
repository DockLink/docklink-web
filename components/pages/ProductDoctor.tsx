import ClosingCTA from "@/components/home/ClosingCTA";
import FAQ from "@/components/home/FAQ";
import ProductIcon from "@/components/icons/ProductIcon";
import PhoneStory, { type PhoneStoryItem } from "@/components/products/PhoneStory";
import ProductHero from "@/components/products/ProductHero";
import { heroShotFor, shotForVisual } from "@/components/products/shots";
import { Section } from "@/components/ui/Section";
import { Heading, Text } from "@/components/ui/Typography";
import { demoCta, doctorDataPoints, productExtras } from "@/data/productPages";
import type { ProductDocument } from "@/lib/cms/types";
import { withContactContext } from "@/lib/contact";

// Tells the contact page what the visitor came for (/contact?product=doctor)
const contactCtx = { product: "doctor", from: "/products/doctor" } as const;
const pageCta = { label: demoCta.label, href: withContactContext(demoCta.href, contactCtx) };

/**
 * Doctor App: a phone held still while the day's work scrolls past it (the
 * page's signature), then how patient data is kept to the right people, and the close.
 */
export default function ProductDoctor({ data }: { data: ProductDocument }) {
  const extras = productExtras.doctor;
  const items: PhoneStoryItem[] = data.features.map((f) => ({
    id: f.id,
    label: f.label,
    title: f.title,
    body: f.body,
    shot: shotForVisual(f.visualKey),
  }));

  return (
    <>
      <ProductHero
        tone="navy"
        icon={data.icon}
        name={data.name}
        headline={data.headline}
        subhead={data.subhead}
        ctaLabel={demoCta.label}
        ctaHref={withContactContext(data.primaryCtaHref || demoCta.href, contactCtx)}
        shot={heroShotFor(data.slug, data.name)}
        facts={extras.facts}
      />

      {items.length > 0 && (
        <Section aria-labelledby="day-title">
          <div className="scroll-rise mx-auto max-w-[40rem] text-center">
            <Heading level={2} id="day-title">
              Your whole practice, on one screen
            </Heading>
            <Text className="mx-auto mt-4 text-muted">
              Records, bookings and prescriptions, sized for a thumb and fast enough for a ward round.
            </Text>
          </div>
          <div className="mt-14 lg:mt-6">
            <PhoneStory items={items} />
          </div>
        </Section>
      )}

      {/* [TBC] Every point in this section needs confirming before launch (data/productPages.ts) */}
      <Section tone="dark" aria-labelledby="data-title">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="scroll-rise lg:col-span-4">
            <Heading level={2} id="data-title" onNavy className="max-w-[16ch]">
              Patient data, kept to the right people
            </Heading>
          </div>
          <ul className="grid gap-px overflow-hidden rounded-surface border border-line bg-line sm:grid-cols-3 lg:col-span-8">
            {doctorDataPoints.map((p, i) => (
              <li
                key={p.title}
                className="scroll-rise bg-navy p-6"
                style={{ "--rise-i": i } as React.CSSProperties}
              >
                <span className="flex size-10 items-center justify-center rounded-control bg-brand text-white">
                  <ProductIcon name={p.icon} className="size-5" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-white">{p.title}</h3>
                <p className="mt-2 text-base text-on-navy-muted">{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <FAQ items={extras.faq} title="Questions about the app" intro="Something else on your mind? Ask us in a demo." cta={pageCta} />

      <ClosingCTA headline={data.cta.headline} sub={data.cta.sub} cta={pageCta} />
    </>
  );
}
