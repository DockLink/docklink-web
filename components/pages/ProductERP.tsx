// Server component: only the module explorer (and the shared FAQ) hydrate on the client.
import CaseStudyCard from "@/components/CaseStudyCard";
import ClosingCTA from "@/components/home/ClosingCTA";
import FAQ from "@/components/home/FAQ";
import Statement, { strikeWords } from "@/components/home/Statement";
import ModuleExplorer from "@/components/products/ModuleExplorer";
import ProductHero from "@/components/products/ProductHero";
import { heroShotFor } from "@/components/products/shots";
import ProcessTimeline from "@/components/services/ProcessTimeline";
import { Section } from "@/components/ui/Section";
import { Heading, Text } from "@/components/ui/Typography";
import { demoCta, erpFlow, erpStatement, productExtras } from "@/data/productPages";
import type { CaseStudySummary, ProductDocument } from "@/lib/cms/types";
import { withContactContext } from "@/lib/contact";

// Tells the contact page what the visitor came for (/contact?product=erp)
const contactCtx = { product: "erp", from: "/products/erp" } as const;
const pageCta = { label: demoCta.label, href: withContactContext(demoCta.href, contactCtx) };

/**
 * ERP: the problem struck through, then the modules explored one at a time
 * (the page's signature), then one job followed through them, proof and the close.
 */
export default function ProductERP({
  data,
  relatedCaseStudy,
}: {
  data: ProductDocument;
  relatedCaseStudy: CaseStudySummary | null;
}) {
  const extras = productExtras.erp;
  const moduleCount = data.moduleGroups.reduce((n, g) => n + g.modules.length, 0);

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

      <Statement problem={strikeWords(erpStatement.problem)} answer={erpStatement.answer} label="Why DocLink ERP" />

      {data.moduleGroups.length > 0 && (
        <Section tone="surface" aria-labelledby="modules-title">
          <div className="scroll-rise grid gap-4 lg:grid-cols-12 lg:items-end lg:gap-12">
            <Heading level={2} id="modules-title" className="max-w-[20ch] lg:col-span-7">
              {moduleCount} ERP modules, one set of books
            </Heading>
            <Text className="text-muted lg:col-span-5">
              Inventory management, HR and payroll with EPF and ETF, on the same books as your accounts. Start with the modules you need and switch on the rest as you grow. Pick one to see how it works.
            </Text>
          </div>
          <div className="mt-10 sm:mt-14">
            <ModuleExplorer groups={data.moduleGroups} />
          </div>
        </Section>
      )}

      <ProcessTimeline tone="white" eyebrow="" headline={erpFlow.headline} sub={erpFlow.sub} steps={erpFlow.steps} />

      {relatedCaseStudy ? <CaseStudyCard study={relatedCaseStudy} tone="white" /> : null}

      <FAQ items={extras.faq} title="Questions about the ERP" intro="Something else on your mind? Ask us in a demo." cta={pageCta} />

      <ClosingCTA headline={data.cta.headline} sub={data.cta.sub} cta={pageCta} />
    </>
  );
}
