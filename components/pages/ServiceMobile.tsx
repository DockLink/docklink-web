import type { CSSProperties } from "react";
import ClosingCTA from "@/components/home/ClosingCTA";
import FAQ from "@/components/home/FAQ";
import FeatureRows from "@/components/products/FeatureRows";
import ProductHero from "@/components/products/ProductHero";
import Shot from "@/components/products/Shot";
import WorksTogether from "@/components/products/WorksTogether";
import { heroShotFor, shotForVisual } from "@/components/products/shots";
import Checklist from "@/components/services/Checklist";
import CrossPlatformBuild from "@/components/services/CrossPlatformBuild";
import MobileHeroChips from "@/components/services/MobileHeroChips";
import OfflineDemo from "@/components/services/OfflineDemo";
import ProcessTimeline from "@/components/services/ProcessTimeline";
import { Section } from "@/components/ui/Section";
import { Heading, Text } from "@/components/ui/Typography";
import { offlineDemo, quoteCta, serviceExtras, storeChecklist } from "@/data/servicePages";
import type { ServiceDocument } from "@/lib/cms/types";
import { withContactContext } from "@/lib/contact";

// Tells the contact page what the visitor came for (/contact?service=mobile)
const contactCtx = { service: "mobile", from: "/services/mobile" } as const;
const pageCta = { label: quoteCta.label, href: withContactContext(quoteCta.href, contactCtx) };

/**
 * Mobile app development: one codebase on both phones, then an app you can
 * switch offline yourself (the page's signature), design, the store launch,
 * how long it takes, how it connects to the office, questions and the close.
 */
export default function ServiceMobile({ data }: { data: ServiceDocument }) {
  const extras = serviceExtras.mobile;
  const byKey = (k: string) => data.features.find((f) => f.visualKey === k);
  const crossPlatform = byKey("mobile-cross-platform");
  const offline = byKey("mobile-offline");
  const stores = byKey("mobile-app-stores");
  // Rows for whatever isn't given its own section below (today: the UI/design feature)
  const rows = data.features.filter(
    (f) => !["mobile-cross-platform", "mobile-offline", "mobile-app-stores"].includes(f.visualKey),
  );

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
        facts={extras.facts}
        around={<MobileHeroChips />}
      />

      {crossPlatform && (
        <Section aria-labelledby="platforms-title">
          <div className="mx-auto max-w-[44rem] text-center">
            <p className="scroll-rise text-sm font-medium text-brand">{crossPlatform.label}</p>
            <Heading level={2} id="platforms-title" className="scroll-rise mx-auto mt-3 max-w-[18ch]">
              {crossPlatform.title}
            </Heading>
            <Text className="scroll-rise mx-auto mt-4 text-muted">{crossPlatform.body}</Text>
          </div>
          <div className="mt-10 sm:mt-14">
            <CrossPlatformBuild />
          </div>
        </Section>
      )}

      <Section tone="surface" aria-labelledby="offline-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="scroll-rise lg:col-span-6">
            {offline?.label && <p className="text-sm font-medium text-brand">{offline.label}</p>}
            <Heading level={2} id="offline-title" className="mt-3 max-w-[16ch]">
              {offlineDemo.headline}
            </Heading>
            <Text variant="lead" className="mt-4">
              {offlineDemo.sub}
            </Text>
            {offline?.body && <Text className="mt-4 text-muted">{offline.body}</Text>}
            <p className="mt-6 inline-flex rounded-full bg-white px-3 py-1 text-xs font-medium text-muted ring-1 ring-line">
              Example app, for a made-up AC servicing company
            </p>
          </div>
          <div className="lg:col-span-6">
            <OfflineDemo jobs={offlineDemo.jobs} />
          </div>
        </div>
      </Section>

      {rows.length > 0 && <FeatureRows features={rows} />}

      {/* [TBC] the checklist: see data/servicePages.ts */}
      <Section tone="surface" aria-labelledby="stores-title">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-5">
            <div className="scroll-rise">
              {stores?.label && <p className="text-sm font-medium text-brand">{stores.label}</p>}
              <Heading level={2} id="stores-title" className="mt-3 max-w-[16ch]">
                {stores?.title || "We handle the stores"}
              </Heading>
              {stores?.body && <Text className="mt-4 text-muted">{stores.body}</Text>}
            </div>
            <Checklist items={storeChecklist} label="What we look after" className="mt-8" />
          </div>
          <div className="scroll-zoom lg:col-span-7" style={{ "--rise-i": 1 } as CSSProperties}>
            <Shot shot={shotForVisual("mobile-app-stores")} sizes="(min-width: 1024px) 640px, 100vw" />
          </div>
        </div>
      </Section>

      <ProcessTimeline
        tone="white"
        eyebrow={data.processEyebrow}
        headline={data.processHeadline}
        sub={data.processSub}
        steps={data.processSteps}
      />

      <WorksTogether
        title="Your app and your office, in step"
        body="Jobs finished in the field land in the office system the moment the phone has a signal: custom software we build, or DocLink ERP. And we don't only build apps for clients: our own Doctor App runs clinics from a phone."
        from={{ icon: "mobile", name: "App in the field", lines: ["Jobs, photos and signatures", "Works without a signal", "iPhone and Android"] }}
        to={{ icon: "software", name: "System in the office", lines: ["Custom software we build", "Or DocLink ERP", "Reports for the team"] }}
        tag="syncs"
        links={[
          { href: "/services/software", label: "Custom software" },
          { href: "/products/doctor", label: "See the Doctor App" },
        ]}
      />

      <FAQ items={extras.faq} title="Questions about your app" intro="Something else on your mind? Ask us on a call." cta={pageCta} />

      <ClosingCTA headline={data.cta.headline} sub={data.cta.sub} cta={{ label: quoteCta.label, href: withContactContext(data.cta.href || quoteCta.href, contactCtx) }} />
    </>
  );
}
