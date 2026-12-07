import ClosingCTA from "@/components/home/ClosingCTA";
import FAQ from "@/components/home/FAQ";
import Statement, { strikeWords } from "@/components/home/Statement";
import FeatureRows from "@/components/products/FeatureRows";
import ProductHero from "@/components/products/ProductHero";
import { heroShotFor, shotForVisual } from "@/components/products/shots";
import IntegrationHub from "@/components/services/IntegrationHub";
import ProcessTimeline from "@/components/services/ProcessTimeline";
import ProcessToSoftware from "@/components/services/ProcessToSoftware";
import ServiceCaseCards from "@/components/services/ServiceCaseCards";
import { Section } from "@/components/ui/Section";
import { Heading, Text } from "@/components/ui/Typography";
import { integrations, processToSoftware, quoteCta, serviceExtras, softwareStatement } from "@/data/servicePages";
import type { CaseStudySummary, ServiceDocument } from "@/lib/cms/types";
import { withContactContext } from "@/lib/contact";

// Tells the contact page what the visitor came for (/contact?service=software)
const contactCtx = { service: "software", from: "/services/software" } as const;
const pageCta = { label: quoteCta.label, href: withContactContext(quoteCta.href, contactCtx) };

/**
 * Software development (the flagship): the problem struck through, then one
 * purchase order taken from a sketch to a map to a screen (the page's
 * signature), what every system includes, what it connects to, how the
 * project runs, proof and the close.
 */
export default function ServiceSoftware({ data, cases }: { data: ServiceDocument; cases: CaseStudySummary[] }) {
  const extras = serviceExtras.software;
  const workflowShot = shotForVisual("software-workflow");
  const integrationFeature = data.features.find((f) => f.visualKey === "software-integrations");
  const rows = data.features.filter((f) => f.visualKey !== "software-workflow" && f.visualKey !== "software-integrations");

  return (
    <>
      <ProductHero
        tone="navy"
        icon={data.icon}
        name={data.name}
        headline={data.headline}
        subhead={data.subhead}
        ctaLabel={quoteCta.label}
        ctaHref={withContactContext(data.primaryCtaHref || quoteCta.href, contactCtx)}
        shot={heroShotFor(data.slug, data.name)}
        parent={{ label: "Services", href: "/services" }}
        secondary={{ label: "All services", href: "/services" }}
        badge={data.flagship ? "Flagship" : undefined}
        facts={extras.facts}
      />

      <Statement problem={strikeWords(softwareStatement.problem)} answer={softwareStatement.answer} label="Why custom software" />

      <Section tone="surface" aria-labelledby="pts-title">
        <div className="scroll-rise grid gap-4 lg:grid-cols-12 lg:items-end lg:gap-12">
          <Heading level={2} id="pts-title" className="max-w-[20ch] lg:col-span-7">
            {processToSoftware.headline}
          </Heading>
          <Text className="text-muted lg:col-span-5">{processToSoftware.sub}</Text>
        </div>
        <div className="mt-10 sm:mt-14 lg:mt-6">
          <ProcessToSoftware
            stages={processToSoftware.stages}
            nodes={processToSoftware.nodes}
            mess={processToSoftware.mess}
            shot={workflowShot}
          />
        </div>
      </Section>

      {/* The workflow feature is the signature above; integrations get the hub below */}
      {rows.length > 0 && <FeatureRows title="What every system comes with" features={rows} />}

      <IntegrationHub
        headline={integrationFeature?.title || integrations.headline}
        sub={integrationFeature?.body || integrations.sub}
        hub={integrations.hub}
        spokes={integrations.spokes}
        link={{ href: "/products/erp", label: "Or connect it to DocLink ERP" }}
      />

      <ProcessTimeline eyebrow={data.processEyebrow} headline={data.processHeadline} sub={data.processSub} steps={data.processSteps} />

      <ServiceCaseCards title="What we've built for clients like you" cases={cases} />

      <FAQ items={extras.faq} title="Questions about custom software" intro="Something else on your mind? Ask us on a call." cta={pageCta} />

      <ClosingCTA headline={data.cta.headline} sub={data.cta.sub} cta={{ label: quoteCta.label, href: withContactContext(data.cta.href || quoteCta.href, contactCtx) }} />
    </>
  );
}
