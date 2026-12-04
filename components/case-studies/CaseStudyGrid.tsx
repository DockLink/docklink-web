"use client";

import { type ReactNode, useEffect, useState } from "react";
import { cn } from "@/components/ui/cn";

export type GridCard = { slug: string; group: string; node: ReactNode };
export type GridGroup = { id: string; label: string; count: number };

/**
 * The featured story and the rest of the cards, with an optional filter by what each
 * client runs on. The cards themselves are server-rendered and passed in.
 *
 * Filter: chips are real toggle buttons (aria-pressed); the choice is mirrored in
 * ?built= so a filtered list can be shared. Filtered, the featured panel steps aside and
 * every match shows as a card. Without JS the chips don't render and everything shows.
 */
export default function CaseStudyGrid({
  featured,
  featuredSlug,
  cards,
  groups,
}: {
  featured: ReactNode;
  featuredSlug: string;
  cards: GridCard[];
  /** Empty: no filter */
  groups: GridGroup[];
}) {
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState("all");

  useEffect(() => {
    const built = new URLSearchParams(window.location.search).get("built");
    // Reading the URL is only possible after mount; one extra render, no layout shift (chips appear with it)
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (built && groups.some((g) => g.id === built)) setActive(built);
    setReady(true);
  }, [groups]);

  function choose(id: string) {
    setActive(id);
    const url = new URL(window.location.href);
    if (id === "all") url.searchParams.delete("built");
    else url.searchParams.set("built", id);
    window.history.replaceState(null, "", url);
  }

  const filtering = active !== "all";
  const shown = filtering ? cards.filter((c) => c.group === active) : cards.filter((c) => c.slug !== featuredSlug);
  const total = cards.length;

  return (
    <div className="grid gap-4 md:gap-6">
      {ready && groups.length > 0 && (
        <div role="group" aria-label="Filter case studies" className="flex flex-wrap gap-2">
          {[{ id: "all", label: "All", count: total }, ...groups].map((g) => (
            <button
              key={g.id}
              type="button"
              aria-pressed={active === g.id}
              onClick={() => choose(g.id)}
              className={cn(
                "inline-flex min-h-10 items-center gap-1.5 rounded-full border px-4 text-sm font-medium transition-colors duration-(--dur-fast)",
                active === g.id
                  ? "border-brand bg-brand text-white"
                  : "border-line-strong bg-white text-ink hover:border-ink/25 active:border-ink/25",
              )}
            >
              {g.label}
              <span className={cn("tabular-nums", active === g.id ? "text-white/80" : "text-subtle")}>{g.count}</span>
            </button>
          ))}
        </div>
      )}

      {ready && groups.length > 0 && (
        <p role="status" className="sr-only">
          {filtering ? `Showing ${shown.length} of ${total} case studies` : `Showing all ${total} case studies`}
        </p>
      )}

      {!filtering && featured}

      {shown.length > 0 && (
        <ul className="grid gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {shown.map((c) => (
            <li
              key={c.slug}
              // An odd card out at tablet width spans the row instead of leaving a gap
              className="md:[&:last-child:nth-child(odd)]:col-span-2 lg:[&:last-child:nth-child(odd)]:col-span-1"
            >
              {c.node}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
