import type { CSSProperties } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Heading, Text } from "@/components/ui/Typography";

/**
 * Your system in the middle, the tools it talks to around it. The spokes draw
 * out from the centre once on reveal and each name fades in after its spoke
 * (globals.css, "Service pages"). Names only: no third-party logos.
 * Phones: the hub, then the names as a two-column list under it.
 */
export default function IntegrationHub({
  headline,
  sub,
  hub,
  spokes,
  link,
}: {
  headline: string;
  sub: string;
  hub: string;
  spokes: string[];
  link?: { href: string; label: string };
}) {
  const n = spokes.length;
  // Points on an ellipse around the centre, starting top-left, clockwise
  const points = spokes.map((_, i) => {
    const a = (-150 + (360 / n) * i) * (Math.PI / 180);
    return { x: 50 + 38 * Math.cos(a), y: 50 + 38 * Math.sin(a) };
  });

  return (
    <Section aria-labelledby="hub-title">
      <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="scroll-rise lg:col-span-5">
          <Heading level={2} id="hub-title" className="max-w-[18ch]">
            {headline}
          </Heading>
          <Text className="mt-4 text-muted">{sub}</Text>
          {link && (
            <Link
              href={link.href}
              className="group mt-6 inline-flex h-11 items-center gap-1 text-sm font-medium text-brand hover:text-brand-hover"
            >
              {link.label}
              <ChevronRight
                aria-hidden
                className="size-4 transition-transform duration-(--dur-base) ease-standard group-hover:translate-x-1"
                strokeWidth={1.75}
              />
            </Link>
          )}
        </div>

        <div data-reveal="" className="lg:col-span-7">
          {/* Wide: the diagram. The list beneath carries the same names for everyone else. */}
          <div className="relative mx-auto hidden aspect-[16/11] max-w-[40rem] sm:block">
            <svg
              aria-hidden
              viewBox="0 0 160 110"
              className="absolute inset-0 size-full text-brand/50"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.4"
            >
              {points.map((p, i) => (
                <path
                  key={spokes[i]}
                  className="draw-path"
                  pathLength={1}
                  // Same box shape as the viewBox (16:11), so % maps straight across
                  d={`M80 55 L${(p.x * 1.6).toFixed(1)} ${(p.y * 1.1).toFixed(1)}`}
                  style={{ "--i": i } as CSSProperties}
                />
              ))}
            </svg>
            <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center rounded-surface bg-gradient-brand px-6 py-5 text-center text-white shadow-shot">
              <span className="text-xs text-white/80">At the centre</span>
              <span className="mt-1 text-lg font-semibold">{hub}</span>
            </div>
            <ul aria-hidden>
              {points.map((p, i) => (
                <li
                  key={spokes[i]}
                  className="draw-fade absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-line bg-white px-3.5 py-2 text-sm font-medium text-ink shadow-hairline"
                  style={{ left: `${p.x}%`, top: `${p.y}%`, "--i": i } as CSSProperties}
                >
                  {spokes[i]}
                </li>
              ))}
            </ul>
          </div>

          <div className="sm:hidden">
            <div className="mx-auto w-fit rounded-surface bg-gradient-brand px-6 py-4 text-center text-lg font-semibold text-white">
              {hub}
            </div>
            <ul className="mt-6 grid grid-cols-2 gap-2">
              {spokes.map((s) => (
                <li key={s} className="rounded-control border border-line bg-white px-3 py-2.5 text-sm font-medium text-ink">
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <p className="sr-only">Connects to: {spokes.join(", ")}.</p>
        </div>
      </div>
    </Section>
  );
}
