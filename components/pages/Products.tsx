import type { CSSProperties } from "react";
import Link from "next/link";
import ClosingCTA from "@/components/home/ClosingCTA";
import FAQ from "@/components/home/FAQ";
import ProductIcon from "@/components/icons/ProductIcon";
import CompareTable from "@/components/products/CompareTable";
import ProductChooser, { type ChooserOption } from "@/components/products/ProductChooser";
import WorksTogether from "@/components/products/WorksTogether";
import { heroShotFor } from "@/components/products/shots";
import { Container, Section } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Typography";
import { compareRows, demoCta, listingFaq, productExtras } from "@/data/productPages";
import type { ProductListing, ProductSummary } from "@/lib/cms/types";
import { withContactContext } from "@/lib/contact";

const pageCta = { label: demoCta.label, href: withContactContext(demoCta.href, { from: "/products" }) };

const delay = (ms: number) => ({ "--enter-delay": `${ms}ms` }) as CSSProperties;

/** Short names for links ("See the ERP"), from the CMS name */
const shortName: Record<string, string> = { erp: "ERP", pos: "POS", doctor: "Doctor App" };

/**
 * All products. The navy hero names them; the chooser is the page's one bold
 * moment (pick the sentence that describes your business, see the product);
 * then how two of them connect, a side-by-side table, questions and the close.
 */
export default function Products({ listing, products }: { listing: ProductListing; products: ProductSummary[] }) {
  const options: ChooserOption[] = products.map((p) => ({
    slug: p.slug,
    name: p.name,
    icon: p.icon,
    audience: productExtras[p.slug].audience,
    summary: p.listingDesc,
    points: productExtras[p.slug].points,
    link: { href: `/products/${p.slug}`, label: `See the ${shortName[p.slug] ?? p.name}` },
    shot: heroShotFor(p.slug, p.name),
  }));
  const hasPosAndErp = products.some((p) => p.slug === "pos") && products.some((p) => p.slug === "erp");

  return (
    <>
      <section aria-labelledby="products-title" className="relative isolate overflow-hidden bg-gradient-hero">
        <div
          aria-hidden
          className="bg-grid-ledger absolute inset-0 -z-10 text-white opacity-[0.06] [mask-image:radial-gradient(70%_80%_at_85%_20%,black,transparent)]"
        />
        {/* eslint-disable-next-line @next/next/no-img-element -- decorative, CSS-sized; next/image adds nothing */}
        <img
          aria-hidden
          src="/hero/doclink-mark.png"
          alt=""
          width={1280}
          height={1160}
          decoding="async"
          className="absolute -right-40 -top-24 -z-10 w-[34rem] max-w-none opacity-[0.07] lg:-right-16 lg:w-[42rem]"
        />
        <Container className="pb-14 pt-12 sm:pb-16 sm:pt-16 lg:pb-20 lg:pt-24">
          <Heading level={1} size="1" id="products-title" onNavy className="enter max-w-[18ch]">
            {listing.headline}
          </Heading>
          <p className="enter mt-5 max-w-[52ch] text-lg text-on-navy-muted sm:text-xl" style={delay(150)}>
            {listing.subhead}
          </p>
          {/* Straight to a product, for visitors who already know which one */}
          <ul className="enter mt-10 flex flex-wrap gap-3" style={delay(300)} aria-label="Products">
            {products.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/products/${p.slug}`}
                  className="inline-flex h-12 items-center gap-2.5 rounded-control border border-white/20 bg-white/5 pl-3 pr-4 text-base font-medium text-white backdrop-blur-sm transition-colors duration-(--dur-fast) hover:border-white/50 hover:bg-white/10 active:bg-white/10"
                >
                  <ProductIcon name={p.icon} className="size-5 text-blue-200" />
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <Section aria-labelledby="fit-title">
        <Heading level={2} id="fit-title" className="scroll-rise max-w-[20ch]">
          Which one fits your business?
        </Heading>
        <div className="mt-10 sm:mt-12">
          <ProductChooser options={options} />
        </div>
      </Section>

      {hasPosAndErp && <WorksTogether />}

      <CompareTable
        columns={products.map((p) => ({ slug: p.slug, name: p.name, icon: p.icon }))}
        rows={compareRows}
      />

      <FAQ items={listingFaq} title="Before you choose" cta={pageCta} intro="Not sure yet? Ask us on a free call." />

      <ClosingCTA headline={listing.cta.headline} sub={listing.cta.sub} cta={pageCta} />
    </>
  );
}
