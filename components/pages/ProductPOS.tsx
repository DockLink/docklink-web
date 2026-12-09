import CaseStudyCard from "@/components/CaseStudyCard";
import ClosingCTA from "@/components/home/ClosingCTA";
import FAQ from "@/components/home/FAQ";
import ScrollStory, { type StoryStep } from "@/components/motion/ScrollStory";
import ProductHero from "@/components/products/ProductHero";
import WorksTogether from "@/components/products/WorksTogether";
import { heroShotFor, shotForVisual } from "@/components/products/shots";
import { Heading, Text } from "@/components/ui/Typography";
import { demoCta, productExtras } from "@/data/productPages";
import type { CaseStudySummary, ProductDocument } from "@/lib/cms/types";
import { withContactContext } from "@/lib/contact";

// Tells the contact page what the visitor came for (/contact?product=pos)
const contactCtx = { product: "pos", from: "/products/pos" } as const;
const pageCta = {
  label: demoCta.label,
  href: withContactContext(demoCta.href, contactCtx),
};

/**
 * POS: one sale followed from the counter to the day's close (the page's
 * signature: a numbered scroll story, because it really is a sequence),
 * then how the day's takings reach the ERP, proof and the close.
 */
/** Section heading row; the pinned copy passes "p" so only one real h2 is in the HTML */
const header = (as?: "p") => (
  <div className="grid gap-4 lg:grid-cols-12 lg:items-end lg:gap-12">
    <Heading level={2} as={as} className="max-w-[18ch] lg:col-span-7">
      One sale, followed through
    </Heading>
    <Text className="text-muted lg:col-span-5">
      From the scan at the counter to the report at closing time, without anyone
      re-typing a thing.
    </Text>
  </div>
);

export default function ProductPOS({
  data,
  relatedCaseStudy,
}: {
  data: ProductDocument;
  relatedCaseStudy: CaseStudySummary | null;
}) {
  const extras = productExtras.pos;
  const steps: StoryStep[] = data.features.map((f, i) => ({
    id: f.id,
    // The CMS label is the short name of the step; its title and body explain it
    title: f.label || f.title,
    body: f.label ? `${f.title} ${f.body}` : f.body,
    marker: i + 1,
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
        ctaHref={withContactContext(
          data.primaryCtaHref || demoCta.href,
          contactCtx,
        )}
        shot={heroShotFor(data.slug, data.name)}
        facts={extras.facts}
      />

      {steps.length > 0 && (
        <ScrollStory
          label="One sale, followed through"
          steps={steps}
          header={header()}
          pinnedHeader={header("p")}
        />
      )}

      <WorksTogether
        title="The day's takings, straight into the books"
        body="Pair DocLink POS with DocLink ERP and each shift's sales, payments and stock movements post to the ledger when the day closes. Your accountant sees them the next morning."
        link={{ href: "/products/erp", label: "See the ERP" }}
      />

      {relatedCaseStudy ? (
        <CaseStudyCard study={relatedCaseStudy} tone="white" />
      ) : null}

      <FAQ
        items={extras.faq}
        title="Questions about the POS"
        intro="Something else on your mind? Ask us in a demo."
        cta={pageCta}
      />

      <ClosingCTA
        headline={data.cta.headline}
        sub={data.cta.sub}
        cta={pageCta}
      />
    </>
  );
}
