import type { CSSProperties } from "react";
import { Check } from "lucide-react";
import { cn } from "@/components/ui/cn";
import { nextSteps } from "@/data/contactPage";

/**
 * What happens after the form: three steps on a vertical line. Beside the form
 * nothing is done yet; on the success screen the first step is ticked.
 * Motion: the steps fill in one after another on load (contact-step, globals.css).
 */
export default function NextSteps({ done = 0, className }: { done?: number; className?: string }) {
  return (
    <div className={cn("relative", className)}>
      {/* The line joining the three nodes (outside the list: an <ol> may only hold <li>) */}
      <span aria-hidden className="absolute bottom-4 left-4 top-4 w-px bg-line-strong" />
      <ol className="relative space-y-6">
      {nextSteps.map((s, i) => {
        const isDone = i < done;
        return (
          <li key={s.title} className="contact-step relative pl-12" style={{ "--i": i } as CSSProperties}>
            <span
              aria-hidden
              className={cn(
                "absolute left-0 top-0 flex size-8 items-center justify-center rounded-full border text-sm font-semibold tabular-nums",
                isDone ? "border-brand bg-brand text-white" : "border-brand/40 bg-white text-brand",
              )}
            >
              {isDone ? <Check className="contact-tick size-4" strokeWidth={2.5} /> : i + 1}
            </span>
            <p className="font-medium text-ink">
              {s.title}
              {isDone && <span className="sr-only"> (done)</span>}
            </p>
            <p className="mt-1 text-sm text-muted">{s.sub}</p>
          </li>
        );
      })}
      </ol>
    </div>
  );
}
