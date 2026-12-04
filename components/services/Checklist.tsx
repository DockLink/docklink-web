import type { CSSProperties } from "react";
import { cn } from "@/components/ui/cn";

/**
 * A plain list of what's included. Each tick draws in turn as the list is
 * revealed (globals.css, "Service pages"); at rest every tick is drawn.
 */
export default function Checklist({
  items,
  muted = false,
  className,
  label,
}: {
  items: string[];
  /** For "what's extra": a plus in a circle instead of a filled tick */
  muted?: boolean;
  className?: string;
  label?: string;
}) {
  return (
    <ul data-reveal="" aria-label={label} className={cn("divide-y divide-line border-y border-line", className)}>
      {items.map((item, i) => (
        <li key={item} className="flex items-start gap-4 py-4 text-base text-ink-2 sm:text-lg">
          <svg
            aria-hidden
            viewBox="0 0 24 24"
            className={cn("mt-0.5 size-6 shrink-0", muted ? "text-subtle" : "text-brand")}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ "--i": i } as CSSProperties}
          >
            <circle cx="12" cy="12" r="10.5" strokeWidth="1.25" className={muted ? undefined : "fill-brand-soft stroke-brand-soft"} />
            {muted ? (
              <path className="draw-path" pathLength={1} d="M12 7.5v9M7.5 12h9" />
            ) : (
              <path className="draw-path" pathLength={1} d="M7.5 12.5l3 3 6-6.5" />
            )}
          </svg>
          {item}
        </li>
      ))}
    </ul>
  );
}
