import Link from "next/link";
import ProductIcon from "@/components/icons/ProductIcon";
import { Section } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Typography";
import type { ProductSlug } from "@/lib/cms/types";

type Column = { slug: ProductSlug; name: string; icon: string };
type Row = { label: string; values: Record<ProductSlug, string> };

/**
 * The three products side by side. A real table from md up; on phones each
 * product becomes its own list, so nothing scrolls sideways.
 */
export default function CompareTable({ columns, rows }: { columns: Column[]; rows: Row[] }) {
  return (
    <Section aria-labelledby="compare-title">
      <Heading level={2} id="compare-title" className="scroll-rise max-w-[20ch]">
        The three, side by side
      </Heading>

      {/* md and up: one table */}
      <div className="scroll-rise mt-10 hidden md:block">
        <table className="w-full table-fixed border-collapse text-left">
          <caption className="sr-only">DocLink products compared</caption>
          <colgroup>
            <col className="w-[18%]" />
            {columns.map((c) => (
              <col key={c.slug} />
            ))}
          </colgroup>
          <thead>
            <tr className="border-b border-line-strong">
              <td />
              {columns.map((c) => (
                <th key={c.slug} scope="col" className="px-4 pb-5 align-bottom lg:px-6">
                  <Link
                    href={`/products/${c.slug}`}
                    className="group inline-flex items-center gap-3 rounded-control text-lg font-semibold text-ink transition-colors duration-(--dur-fast) hover:text-brand active:text-brand"
                  >
                    <span className="flex size-10 items-center justify-center rounded-control bg-brand-soft text-brand transition-colors duration-(--dur-base) group-hover:bg-brand group-hover:text-white">
                      <ProductIcon name={c.icon} className="size-5" />
                    </span>
                    {c.name}
                  </Link>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.label} className="border-b border-line">
                <th scope="row" className="py-5 pr-4 align-top text-sm font-medium text-muted">
                  {r.label}
                </th>
                {columns.map((c) => (
                  <td key={c.slug} className="px-4 py-5 align-top text-base text-ink-2 lg:px-6">
                    {r.values[c.slug]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Phones: one list per product */}
      <div className="mt-10 space-y-10 md:hidden">
        {columns.map((c) => (
          <div key={c.slug} className="scroll-rise">
            <h3>
              <Link href={`/products/${c.slug}`} className="inline-flex items-center gap-3 text-lg font-semibold text-ink">
                <span className="flex size-10 items-center justify-center rounded-control bg-brand-soft text-brand">
                  <ProductIcon name={c.icon} className="size-5" />
                </span>
                {c.name}
              </Link>
            </h3>
            <dl className="mt-4 divide-y divide-line border-y border-line">
              {rows.map((r) => (
                <div key={r.label} className="py-3">
                  <dt className="text-sm text-muted">{r.label}</dt>
                  <dd className="mt-0.5 text-base text-ink-2">{r.values[c.slug]}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </Section>
  );
}
