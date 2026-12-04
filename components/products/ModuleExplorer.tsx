"use client";

import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import ProductIcon from "@/components/icons/ProductIcon";
import { cn } from "@/components/ui/cn";
import type { ProductModuleGroup } from "@/lib/cms/types";
import { VISUAL_KEY_LABELS } from "@/lib/cms/visuals";
import Shot from "./Shot";
import { shotForVisual } from "./shots";

/** "ERP — CRM pipeline" → "CRM pipeline" */
const viewName = (key: string) =>
  ((VISUAL_KEY_LABELS as Record<string, string>)[key] ?? "Screen").replace(/^[^—]+—\s*/, "");

/**
 * The ERP's modules, explored one at a time (the ERP page's signature section).
 *
 * Modules with a write-up in the CMS are tabs: choosing one shows its screen and
 * what it does. A module with more than one screen gets a small switcher. The rest
 * are listed under their group as "Also included", so no tab ever opens onto nothing.
 *
 * Wide screens: grouped list on the left, the panel pinned beside it.
 * Phones: the tabs become a row of pills that scrolls sideways above the panel.
 * One WAI-ARIA tablist; arrow keys, Home and End move between modules.
 * A link to #module-slug (e.g. #payroll-management) opens that module.
 */
export default function ModuleExplorer({ groups }: { groups: ProductModuleGroup[] }) {
  const modules = useMemo(() => groups.flatMap((g) => g.modules.filter((m) => m.detail)), [groups]);
  const [active, setActive] = useState(0);
  const [view, setView] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  // Deep link: #crm, #payroll-management…
  useEffect(() => {
    const slug = decodeURIComponent(window.location.hash.slice(1));
    const i = modules.findIndex((m) => m.slug === slug);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reading the URL hash once on load
    if (i > 0) setActive(i);
  }, [modules]);

  // Phone row: slide the active pill into view, sideways only (never moves the page)
  useEffect(() => {
    const tab = tabs.current[active];
    const row = tab?.closest<HTMLElement>('[role="tablist"]');
    if (!tab || !row || row.scrollWidth <= row.clientWidth) return;
    const left = tab.offsetLeft - row.offsetLeft - 16;
    row.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
  }, [active]);

  const show = (i: number, focus = false) => {
    setActive(i);
    setView(0);
    if (focus) tabs.current[i]?.focus({ preventScroll: true });
    history.replaceState(null, "", `#${modules[i].slug}`);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const n = modules.length;
    const keys: Record<string, number> = {
      ArrowDown: (i + 1) % n,
      ArrowRight: (i + 1) % n,
      ArrowUp: (i - 1 + n) % n,
      ArrowLeft: (i - 1 + n) % n,
      Home: 0,
      End: n - 1,
    };
    if (!(e.key in keys)) return;
    e.preventDefault();
    show(keys[e.key], true);
  };

  if (!modules.length) return null;

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
      {/* ── Tabs ─────────────────────────────────────────────────────── */}
      <div className="min-w-0 lg:col-span-4">
        <div
          role="tablist"
          aria-label="ERP modules"
          aria-orientation="vertical"
          // Phones: one sideways-scrolling row. Wide screens: grouped column.
          className="-mx-gutter flex snap-x gap-2 overflow-x-auto px-gutter pb-2 [scrollbar-width:none] sm:-mx-6 sm:px-6 lg:mx-0 lg:block lg:overflow-visible lg:px-0 lg:pb-0"
        >
          {groups.map((g) => {
            const own = g.modules.filter((m) => m.detail);
            const others = g.modules.filter((m) => !m.detail);
            if (!own.length && !others.length) return null;
            return (
              <div key={g.id} role="presentation" className="contents lg:mb-8 lg:block lg:last:mb-0">
                <p role="presentation" aria-hidden className="mb-2 hidden text-sm font-medium text-muted lg:block">
                  {g.label}
                </p>
                {own.map((m) => {
                  const i = modules.indexOf(m);
                  const on = active === i;
                  return (
                    <button
                      key={m.id}
                      ref={(el) => {
                        tabs.current[i] = el;
                      }}
                      type="button"
                      role="tab"
                      id={`module-tab-${m.slug}`}
                      aria-selected={on}
                      aria-controls={`module-panel-${m.slug}`}
                      tabIndex={on ? 0 : -1}
                      onClick={() => show(i)}
                      onKeyDown={(e) => onKeyDown(e, i)}
                      className={cn(
                        "group flex min-h-11 shrink-0 snap-start items-center gap-3 rounded-full border px-4 text-left text-sm font-medium transition-[background-color,border-color,color] duration-(--dur-base) ease-standard",
                        "lg:mb-1 lg:w-full lg:rounded-control lg:border-transparent lg:px-3 lg:py-3 lg:text-base",
                        on
                          ? "border-brand bg-brand text-white lg:border-transparent lg:bg-white lg:text-ink lg:shadow-hairline"
                          : "border-line-strong bg-white text-ink-2 hover:border-ink/30 lg:bg-transparent lg:hover:bg-white/70",
                      )}
                    >
                      <span
                        className={cn(
                          "hidden size-10 shrink-0 items-center justify-center rounded-control transition-colors duration-(--dur-base) lg:flex",
                          on ? "bg-brand text-white" : "bg-white text-subtle shadow-hairline group-hover:text-ink",
                        )}
                      >
                        <ProductIcon name={m.icon} className="size-5" />
                      </span>
                      <span className="min-w-0">
                        <span className="block whitespace-nowrap lg:whitespace-normal">{m.name}</span>
                        <span className={cn("hidden text-sm font-normal lg:block", on ? "text-muted" : "text-subtle")}>
                          {m.benefit}
                        </span>
                      </span>
                    </button>
                  );
                })}
                {others.length > 0 && (
                  <p role="presentation" className="mt-2 hidden pl-3 text-sm text-muted lg:block">
                    Also included: {others.map((m) => m.name).join(", ")}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Panel ────────────────────────────────────────────────────── */}
      <div className="min-w-0 lg:col-span-8">
        <div className="lg:sticky lg:top-24">
          {modules.map((m, i) => {
            const detail = m.detail!;
            const blocks = detail.blocks;
            const current = blocks[Math.min(active === i ? view : 0, blocks.length - 1)];
            return (
              <div
                key={m.id}
                role="tabpanel"
                id={`module-panel-${m.slug}`}
                aria-labelledby={`module-tab-${m.slug}`}
                hidden={active !== i}
                className="chooser-panel"
              >
                {current && (
                  <div key={current.id} className="chooser-panel">
                    <Shot shot={shotForVisual(current.visualKey)} sizes="(min-width: 1024px) 760px, 100vw" />
                  </div>
                )}

                <div className="mt-6 grid gap-4 sm:mt-8 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start sm:gap-8">
                  <div>
                    <h3 className="text-2xl font-semibold text-ink">{detail.title}</h3>
                    <p className="mt-1 text-base text-muted">{detail.sub}</p>
                  </div>
                  {/* More than one screen: switch between them */}
                  {blocks.length > 1 && (
                    <div
                      role="group"
                      aria-label={`${m.name} screens`}
                      className="inline-flex self-start rounded-control border border-line bg-white p-1"
                    >
                      {blocks.map((b, k) => (
                        <button
                          key={b.id}
                          type="button"
                          aria-pressed={view === k}
                          onClick={() => setView(k)}
                          className={cn(
                            "h-9 rounded-[6px] px-3 text-sm font-medium transition-colors duration-(--dur-fast)",
                            view === k ? "bg-brand-soft text-brand-ink" : "text-muted hover:text-ink",
                          )}
                        >
                          {viewName(b.visualKey)}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                {current && <p className="mt-4 max-w-[62ch] text-base text-ink-2 sm:text-lg">{current.caption}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
