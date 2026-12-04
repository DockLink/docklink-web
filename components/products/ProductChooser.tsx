"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { Check, ChevronRight } from "lucide-react";
import ProductIcon from "@/components/icons/ProductIcon";
import { cn } from "@/components/ui/cn";
import { scrollToY } from "@/lib/smoothScroll";
import Shot from "./Shot";
import type { ShotSpec } from "./shots";

export type ChooserOption = {
  slug: string;
  name: string;
  icon: string;
  /** Who it's for, in the visitor's words: "I run a shop or restaurant" */
  audience: string;
  summary: string;
  points: string[];
  link: { href: string; label: string };
  shot: ShotSpec;
};

/**
 * "Which one fits?": the visitor picks the sentence that describes their business and
 * the matching product appears beside it. A WAI-ARIA tablist: arrow keys, Home and End
 * move between options. Switching crossfades the panel (globals.css, "Chooser").
 * Every panel is in the page for crawlers and no-JS visitors; only the active one shows.
 */
export default function ProductChooser({ options }: { options: ChooserOption[] }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (i: number) => {
    const next = (i + options.length) % options.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  // Stacked layout: the panel sits below all the options, so bring it into view after a tap
  const choose = (i: number) => {
    setActive(i);
    if (window.matchMedia("(min-width: 1024px)").matches) return;
    requestAnimationFrame(() => {
      const panel = document.getElementById(`fit-panel-${options[i].slug}`);
      if (panel) scrollToY(panel.getBoundingClientRect().top + window.scrollY - 88);
    });
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const keys: Record<string, number> = {
      ArrowDown: i + 1,
      ArrowRight: i + 1,
      ArrowUp: i - 1,
      ArrowLeft: i - 1,
      Home: 0,
      End: options.length - 1,
    };
    if (!(e.key in keys)) return;
    e.preventDefault();
    select(keys[e.key]);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-5">
        <div role="tablist" aria-orientation="vertical" aria-label="Your business" className="flex flex-col gap-2 lg:sticky lg:top-28">
          {options.map((o, i) => {
            const on = active === i;
            return (
              <button
                key={o.slug}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`fit-tab-${o.slug}`}
                aria-selected={on}
                aria-controls={`fit-panel-${o.slug}`}
                tabIndex={on ? 0 : -1}
                onClick={() => choose(i)}
                onKeyDown={(e) => onKeyDown(e, i)}
                className={cn(
                  "group relative flex min-h-11 w-full items-center gap-4 rounded-surface border px-4 py-4 text-left transition-[border-color,background-color,box-shadow] duration-(--dur-base) ease-standard sm:px-5 sm:py-5",
                  on
                    ? "border-brand bg-white shadow-[0_0_0_3px_rgb(29_78_216/0.1)]"
                    : "border-line bg-white hover:border-line-strong active:border-line-strong",
                )}
              >
                <span
                  className={cn(
                    "flex size-11 shrink-0 items-center justify-center rounded-control transition-colors duration-(--dur-base) ease-standard",
                    on ? "bg-brand text-white" : "bg-surface text-subtle group-hover:text-ink",
                  )}
                >
                  <ProductIcon name={o.icon} className="size-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span
                    className={cn(
                      "block text-lg font-semibold tracking-[-0.01em] transition-colors duration-(--dur-base) sm:text-xl",
                      on ? "text-ink" : "text-ink-2 group-hover:text-ink",
                    )}
                  >
                    {o.audience}
                  </span>
                  <span className={cn("mt-0.5 block text-sm", on ? "text-brand" : "text-muted")}>{o.name}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="min-w-0 lg:col-span-7">
        {options.map((o, i) => (
          <div
            key={o.slug}
            role="tabpanel"
            id={`fit-panel-${o.slug}`}
            aria-labelledby={`fit-tab-${o.slug}`}
            hidden={active !== i}
            className="chooser-panel"
          >
            {o.shot.phone ? (
              // Phone screens sit on a quiet panel the height of a desktop shot
              <div className="rounded-surface border border-line bg-surface px-6 py-8 sm:py-10">
                <div className="mx-auto max-w-[220px]">
                  <Shot shot={o.shot} priority={i === 0} sizes="220px" />
                </div>
              </div>
            ) : (
              <Shot shot={o.shot} priority={i === 0} sizes="(min-width: 1024px) 680px, 100vw" />
            )}
            <div className="mt-8 grid gap-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
              <div>
                <h3 className="text-2xl font-semibold text-ink">{o.name}</h3>
                <p className="mt-2 max-w-[48ch] text-base text-muted">{o.summary}</p>
                <ul className="mt-5 space-y-2.5">
                  {o.points.map((p) => (
                    <li key={p} className="flex gap-2.5 text-base text-ink-2">
                      <Check aria-hidden className="mt-1 size-4 shrink-0 text-brand" strokeWidth={2} />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href={o.link.href}
                className="inline-flex h-11 items-center gap-1 self-start rounded-control text-sm font-medium text-brand transition-colors duration-(--dur-fast) hover:text-brand-hover active:text-brand-hover sm:self-end"
              >
                {o.link.label}
                <ChevronRight aria-hidden className="size-4" strokeWidth={1.75} />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
