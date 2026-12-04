import Link from "next/link";
import { ChevronRight } from "lucide-react";
import ProductIcon from "@/components/icons/ProductIcon";
import { Section } from "@/components/ui/Section";
import { Heading, Text } from "@/components/ui/Typography";

/** One end of the connection: a product and what it hands over or receives */
function Node({ icon, name, lines }: { icon: string; name: string; lines: string[] }) {
  return (
    <div className="rounded-surface border border-line bg-surface p-5 sm:p-6">
      <div className="flex items-center gap-3">
        <span className="flex size-10 items-center justify-center rounded-control bg-brand text-white">
          <ProductIcon name={icon} className="size-5" />
        </span>
        <p className="text-lg font-semibold text-white">{name}</p>
      </div>
      <ul className="mt-4 space-y-1.5 text-sm text-on-navy-muted">
        {lines.map((l) => (
          <li key={l}>{l}</li>
        ))}
      </ul>
    </div>
  );
}

export type TogetherNode = { icon: string; name: string; lines: string[] };

const POS_NODE: TogetherNode = { icon: "pos", name: "POS at the counter", lines: ["Sales and payments", "Returns and discounts", "Z-report at close"] };
const ERP_NODE: TogetherNode = { icon: "erp", name: "ERP in the office", lines: ["Sales ledger and VAT", "Stock levels by branch", "Cash and bank"] };

/**
 * The one honest connection between the products: the POS hands each day's
 * takings to the ERP's books. The connector draws once as the band reveals
 * (data-reveal; globals.css, "Works together"); resting state is drawn.
 * Service pages pass their own two ends, tag and links.
 */
export default function WorksTogether({
  title = "Your tills and your books, finally talking",
  body = "Run DocLink POS at the counter and DocLink ERP in the office, and each day's sales post straight to the ledger and the stock count. Nobody types the takings in twice.",
  link,
  links = link ? [link] : [],
  from = POS_NODE,
  to = ERP_NODE,
  tag = "each day",
}: {
  title?: string;
  body?: string;
  link?: { href: string; label: string };
  links?: { href: string; label: string }[];
  from?: TogetherNode;
  to?: TogetherNode;
  tag?: string;
}) {
  return (
    <Section tone="dark" aria-labelledby="together-title">
      <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="scroll-rise lg:col-span-5">
          <Heading level={2} id="together-title" onNavy className="max-w-[18ch]">
            {title}
          </Heading>
          <Text variant="lead" onNavy className="mt-4">
            {body}
          </Text>
          {links.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-x-6">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="inline-flex h-11 items-center gap-1 text-sm font-medium text-white transition-colors duration-(--dur-fast) hover:text-blue-200 active:text-blue-200"
                >
                  {l.label}
                  <ChevronRight aria-hidden className="size-4" strokeWidth={1.75} />
                </Link>
              ))}
            </div>
          )}
        </div>

        <div
          data-reveal=""
          className="grid items-center gap-0 sm:grid-cols-[minmax(0,1fr)_7rem_minmax(0,1fr)] lg:col-span-7"
        >
          <Node {...from} />

          {/* Connector: down on phones, across from sm up. Decorative; the copy says what flows. */}
          <div aria-hidden className="relative flex h-16 items-center justify-center sm:h-auto sm:self-stretch">
            <span className="together-line together-line-y absolute inset-y-0 left-1/2 w-px bg-blue-400 sm:hidden" />
            <span className="together-line together-line-x absolute inset-x-0 top-1/2 hidden h-px bg-blue-400 sm:block" />
            <span className="together-tag relative rounded-full border border-blue-400/60 bg-navy px-2.5 py-1 text-xs font-medium text-blue-200">
              {tag}
            </span>
          </div>

          <Node {...to} />
        </div>
      </div>
    </Section>
  );
}
