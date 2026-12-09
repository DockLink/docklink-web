import type { CSSProperties } from "react";
import DemoFormCard from "@/components/landing/DemoFormCard";
import NavyHeroBackdrop from "@/components/ui/NavyHeroBackdrop";
import { Container } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Typography";
import { company } from "@/data/company";
import { pageSeo } from "@/data/seo";
import { contactContext } from "@/lib/contact";
import { seoMetadata } from "@/lib/seo/shared";

// Every variant (?product=erp) shares the plain /demo canonical
export const metadata = seoMetadata({ ...pageSeo.demo, path: "/demo" });

const delay = (ms: number) => ({ "--enter-delay": `${ms}ms` }) as CSSProperties;

/**
 * Google Ads: the form and nothing else. No menu, no footer links (SiteChrome's landing
 * mode); the phone number stays in view for people who'd rather call.
 * ?product=erp / ?product=pos pre-fills the topic.
 */
export default async function Page({ searchParams }: PageProps<"/demo">) {
  const { choice } = contactContext(await searchParams);
  return (
    <section aria-labelledby="demo-title" className="relative isolate overflow-hidden pb-section-sm">
      <NavyHeroBackdrop className="bottom-[45%]" />
      <Container className="pt-10 sm:pt-14 lg:pt-16">
        <div className="mx-auto max-w-2xl">
          <Heading level={1} size="1" id="demo-title" onNavy className="enter">
            Book a free demo
          </Heading>
          <p className="enter mt-4 text-lg text-on-navy-muted sm:text-xl" style={delay(150)}>
            See DocLink ERP or POS running on your own workflow. About 20 minutes, free, no obligation. Or call{" "}
            <a href={company.phoneHref} className="font-medium text-white underline underline-offset-4">
              {company.phone}
            </a>
            .
          </p>
          <div className="enter-shot mt-8 sm:mt-10" style={delay(300)}>
            <DemoFormCard choice={choice} from="/demo" />
          </div>
        </div>
      </Container>
    </section>
  );
}
