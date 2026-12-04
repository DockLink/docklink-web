import type { CSSProperties } from "react";
import {
  FileSpreadsheet,
  Folder,
  type LucideIcon,
  MessageCircle,
  NotebookPen,
  Phone,
  StickyNote,
} from "lucide-react";
import ProductIcon from "@/components/icons/ProductIcon";
import { cn } from "@/components/ui/cn";
import { builtWithInfo } from "@/lib/cms/caseStudyBuiltWith";
import type { CaseStudyBuiltWith } from "@/lib/cms/types";

/** A small icon for an old tool, guessed from its words. Generic note when nothing matches */
function iconFor(item: string): LucideIcon {
  const t = item.toLowerCase();
  if (/excel|spreadsheet|sheet|workbook|quickbooks|power bi/.test(t)) return FileSpreadsheet;
  if (/whatsapp|chat|message|email|hubspot/.test(t)) return MessageCircle;
  if (/phone|call/.test(t)) return Phone;
  if (/folder|file|trello/.test(t)) return Folder;
  if (/hand|paper|ledger|notebook|memory|manual|by hand/.test(t)) return NotebookPen;
  return StickyNote;
}

// Slight, fixed tilts so the old tools read as loose paper, never as a UI
const TILTS = [-2.2, 1.6, -1.1, 2, -1.6, 1.1];

/**
 * What a case-study client ran on before, converging into what they run on now.
 * Stands in for a screenshot of a real client's system: it is plainly a diagram,
 * so it can't be mistaken for their actual software. A real case-<slug>.png
 * replaces it (see CaseVisual).
 *
 * Motion (one-shot, data-reveal + RevealOnce; styles in globals.css, "Before and
 * after"): each old tool is struck through in turn, the lines draw into the card,
 * then the card lights up. Resting state, reduced motion and no-JS: all drawn.
 */
export default function BeforeAfter({
  client,
  before,
  builtWith,
  after,
  modules = [],
  compact = false,
  className,
}: {
  client: string;
  before: string[];
  builtWith: CaseStudyBuiltWith;
  after: string;
  modules?: string[];
  /** Smaller type and fewer chips, for cards */
  compact?: boolean;
  className?: string;
}) {
  const info = builtWithInfo(builtWith);
  const items = before.slice(0, compact ? 4 : 6);
  const chips = modules.slice(0, compact ? 3 : 6);
  const n = items.length;

  // Side by side from sm up, except on cards, which are too narrow: there it stacks
  const split = n > 0 && !compact;
  const label = cn("font-medium text-subtle", compact ? "text-xs" : "text-sm");

  return (
    <figure
      data-reveal
      aria-label={`${client}, before and after`}
      className={cn(
        "ba relative overflow-hidden rounded-surface border border-line bg-white",
        compact ? "p-5 sm:p-6" : "p-6 sm:p-10 lg:p-12",
        className,
      )}
    >
      {/* Labels sit in their own row so the lines below meet the slips at their centres */}
      {split && (
        <div aria-hidden className="mb-3 hidden grid-cols-[minmax(0,1fr)_5rem_minmax(0,1.15fr)] gap-5 sm:grid">
          <p className={label}>Before</p>
          <span />
          <p className={label}>Now</p>
        </div>
      )}
      <div className={cn("grid gap-5", split && "sm:grid-cols-[minmax(0,1fr)_5rem_minmax(0,1.15fr)] sm:items-stretch", compact && "gap-3")}>
        {n > 0 && (
          <div className="flex flex-col">
            <p className={cn(label, split && "sm:sr-only")}>Before</p>
            <ul
              className={cn(
                "mt-3 flex flex-wrap gap-2",
                split && "sm:mt-0 sm:h-full sm:flex-col sm:flex-nowrap sm:justify-around sm:gap-0 sm:py-1",
              )}
            >
              {items.map((item, i) => {
                const Icon = iconFor(item);
                return (
                  <li
                    key={item}
                    className={cn(
                      "ba-slip flex w-fit max-w-full items-center gap-2 rounded-control border border-dashed border-line-strong bg-surface text-muted",
                      compact ? "px-2.5 py-1.5 text-xs" : "px-3 py-2 text-sm sm:text-base",
                    )}
                    style={{ "--tilt": `${TILTS[i % TILTS.length]}deg`, "--i": i } as CSSProperties}
                  >
                    <Icon aria-hidden className={cn("shrink-0 text-subtle", compact ? "size-3.5" : "size-4")} strokeWidth={1.75} />
                    <s className="ba-strike">{item}</s>
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        {/* Lines from every old tool into the one system (side by side). Stacked: a short drop */}
        {split && (
          <svg
            aria-hidden
            className="hidden h-full w-full overflow-visible text-brand sm:block"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            {items.map((item, i) => {
              // Matches justify-around on the list: slip i is centred at (i + 0.5) / n
              const y = ((i + 0.5) / n) * 100;
              return (
                <path
                  key={item}
                  className="ba-line"
                  pathLength={1}
                  d={`M0 ${y} C 55 ${y}, 45 50, 100 50`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  strokeOpacity={0.55}
                  vectorEffect="non-scaling-stroke"
                  style={{ "--i": i } as CSSProperties}
                />
              );
            })}
          </svg>
        )}
        {n > 0 && <span aria-hidden className={cn("ba-drop ml-6 block h-5 w-px bg-brand/50", split && "sm:hidden")} />}

        <div className={cn(split && "sm:self-center")}>
          <p className={cn(label, split && "sm:sr-only")}>Now</p>
          <div
            className={cn(
              "ba-card mt-3 rounded-surface bg-navy text-on-navy-muted shadow-hairline",
              split && "sm:mt-0",
              compact ? "p-4" : "p-5 sm:p-6",
            )}
          >
            <div className="flex items-center gap-3">
              <span
                className={cn(
                  "flex shrink-0 items-center justify-center rounded-control bg-brand text-white",
                  compact ? "size-8" : "size-10",
                )}
              >
                <ProductIcon name={builtWith || "software"} className={compact ? "size-4" : "size-5"} />
              </span>
              <p className={cn("font-semibold text-white", compact ? "text-sm" : "text-lg")}>
                {info ? info.name : `${client}'s own system`}
              </p>
            </div>
            {after && <p className={cn("mt-3", compact ? "text-xs" : "text-sm sm:text-base")}>{after}</p>}
            {chips.length > 0 && (
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {chips.map((m) => (
                  <li
                    key={m}
                    className={cn("rounded-full bg-white/10 text-white", compact ? "px-2 py-0.5 text-[11px]" : "px-2.5 py-1 text-xs")}
                  >
                    {m}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </figure>
  );
}
