import type { CSSProperties } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/components/ui/cn";
import { milestones } from "@/data/company";

const desktopCols: Record<number, string> = {
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
  5: "lg:grid-cols-5",
  6: "lg:grid-cols-6",
};

/**
 * How DocLink got here, on the process timeline's line: it fills as you scroll and
 * each dot lights as the line reaches it (.process in globals.css). Down the left on
 * phones, across on desktop. A milestone without a confirmed year shows without one.
 */
export default function Milestones() {
  const n = milestones.length;
  return (
    // The line sits beside the list, not in it: an <ol> may only hold <li>
    <div className="process relative">
      <span
        aria-hidden
        className="absolute bottom-3 left-3 top-3 w-px bg-line-strong lg:bottom-auto lg:left-3 lg:right-(--line-end) lg:top-3 lg:h-px lg:w-auto"
        // Desktop: stop at the last dot
        style={{ "--line-end": `calc((100% - ${n - 1} * 1.5rem) / ${n} - 0.75rem)` } as CSSProperties}
      >
        <span className="process-fill block size-full origin-top bg-brand lg:origin-left" />
      </span>

      <ol className={cn("relative grid gap-10 lg:gap-6", desktopCols[n] ?? "lg:grid-cols-6")}>
      {milestones.map((m, i) => (
        <li key={m.title} className="relative pl-12 lg:pl-0 lg:pt-12">
          <span
            aria-hidden
            className="process-node absolute left-0 top-0 flex size-6 items-center justify-center rounded-full border border-brand bg-white text-brand"
            style={{ "--i": i, "--n": n } as CSSProperties}
          >
            <span className="size-1.5 rounded-full bg-current" />
          </span>
          {m.year && <p className="text-sm font-semibold tabular-nums text-brand">{m.year}</p>}
          <h3 className={cn("text-lg font-semibold text-ink", m.year && "mt-1")}>
            {m.href ? (
              <Link
                href={m.href}
                className="group inline-flex items-center gap-1 transition-colors duration-(--dur-fast) hover:text-brand active:text-brand"
              >
                {m.title}
                <ChevronRight
                  aria-hidden
                  className="size-4 text-subtle transition-[color,transform] duration-(--dur-base) ease-standard group-hover:translate-x-0.5 group-hover:text-brand"
                  strokeWidth={1.75}
                />
              </Link>
            ) : (
              m.title
            )}
          </h3>
          <p className="mt-2 text-sm text-muted">{m.sub}</p>
        </li>
      ))}
      </ol>
    </div>
  );
}
