import ClosingCTA from "@/components/home/ClosingCTA";
import FAQ from "@/components/home/FAQ";
import FeatureRows from "@/components/products/FeatureRows";
import ProductHero from "@/components/products/ProductHero";
import { heroShotFor, shotForVisual } from "@/components/products/shots";
import Checklist from "@/components/services/Checklist";
import PageJobs from "@/components/services/PageJobs";
import ProcessTimeline from "@/components/services/ProcessTimeline";
import ResponsiveDemo from "@/components/services/ResponsiveDemo";
import { Section } from "@/components/ui/Section";
import { Heading, Text } from "@/components/ui/Typography";
import { pageJobs, quoteCta, serviceExtras, webIncluded, webScope } from "@/data/servicePages";
import type { ServiceDocument } from "@/lib/cms/types";
import { withContactContext } from "@/lib/contact";

// Tells the contact page what the visitor came for (/contact?service=web)
const contactCtx = { service: "web", from: "/services/web" } as const;
const pageCta = { label: quoteCta.label, href: withContactContext(quoteCta.href, contactCtx) };

/**
 * Web development: an example page annotated part by part (the page's
 * signature), how it's found and fast, the same site on every screen, what's
 * included, how long it takes, questions and the close.
 */
export default function ServiceWeb({ data }: { data: ServiceDocument }) {
  const extras = serviceExtras.web;
  const heroShot = heroShotFor(data.slug, data.name);
  const responsive = data.features.find((f) => f.visualKey === "web-responsive");
  const rows = data.features.filter((f) => f.visualKey !== "web-responsive");
  const longest = Math.max(...webScope.map((s) => s.weeks));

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
        shot={heroShot}
        parent={{ label: "Services", href: "/services" }}
        secondary={{ label: "All services", href: "/services" }}
        facts={extras.facts}
      />

      {heroShot.src && (
        <Section aria-labelledby="jobs-title">
          <div className="scroll-rise grid gap-4 lg:grid-cols-12 lg:items-end lg:gap-12">
            <Heading level={2} id="jobs-title" className="max-w-[18ch] lg:col-span-7">
              {pageJobs.headline}
            </Heading>
            <Text className="text-muted lg:col-span-5">{pageJobs.sub}</Text>
          </div>
          <div className="mt-10 sm:mt-14 lg:mt-4">
            <PageJobs jobs={pageJobs.jobs} src={heroShot.src} url={heroShot.url ?? "lakeviewdental.example"} />
          </div>
        </Section>
      )}

      {rows.length > 0 && <FeatureRows title="Found, fast and worth the visit" features={rows} />}

      {responsive && (
        <ResponsiveDemo
          label={responsive.label}
          title={responsive.title}
          body={responsive.body}
          shot={shotForVisual("web-responsive")}
        />
      )}

      {/* [TBC] the whole list: see data/servicePages.ts */}
      <Section aria-labelledby="included-title">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="scroll-rise lg:col-span-4">
            <Heading level={2} id="included-title" className="max-w-[14ch]">
              What&apos;s included
            </Heading>
            <Text className="mt-4 text-muted">Everything a business site needs to go live, in one price.</Text>
          </div>
          <div className="lg:col-span-8">
            <Checklist items={webIncluded.included} label="Included" />
            <h3 className="mt-10 text-base font-semibold text-ink">Quoted separately if you need it</h3>
            <Checklist items={webIncluded.extra} muted label="Quoted separately" className="mt-3" />
          </div>
        </div>
      </Section>

      <ProcessTimeline eyebrow={data.processEyebrow} headline={data.processHeadline} sub={data.processSub} steps={data.processSteps}>
        {/* [TBC] rough sizes: see data/servicePages.ts */}
        <div className="scroll-rise mt-14 rounded-surface border border-line bg-white p-6 sm:mt-16 sm:p-8">
          <h3 className="text-lg font-semibold text-ink">Roughly how long</h3>
          <dl className="mt-6 space-y-4">
            {webScope.map((s) => (
              <div key={s.label} className="grid gap-2 sm:grid-cols-[16rem_minmax(0,1fr)] sm:items-center sm:gap-6">
                <dt className="text-base text-ink-2">{s.label}</dt>
                <dd className="flex items-center gap-3">
                  <span className="h-2.5 rounded-full bg-brand" style={{ width: `${(s.weeks / longest) * 100}%` }} />
                  <span className="shrink-0 text-sm font-medium text-ink tabular-nums">
                    {s.weeks} weeks
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </ProcessTimeline>

      <FAQ items={extras.faq} title="Questions about your website" intro="Something else on your mind? Ask us on a call." cta={pageCta} />

      <ClosingCTA headline={data.cta.headline} sub={data.cta.sub} cta={{ label: quoteCta.label, href: withContactContext(data.cta.href || quoteCta.href, contactCtx) }} />
    </>
  );
}
