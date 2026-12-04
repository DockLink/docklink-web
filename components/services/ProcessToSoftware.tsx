"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Shot from "@/components/products/Shot";
import type { ShotSpec } from "@/components/products/shots";
import { cn } from "@/components/ui/cn";

type Stage = { id: string; title: string; body: string };
type FlowNode = { id: string; title: string; role: string };

/*
  Where each box sits, as % of the canvas: scattered and tilted in the sketch,
  lined up in the map. The same five boxes move between the two, so the
  "tidying up" is literal. Order matches processToSoftware.nodes.
*/
const SKETCH = [
  { x: 5, y: 7, r: -4 },
  { x: 60, y: 5, r: 3 },
  { x: 63, y: 60, r: -2 },
  { x: 7, y: 64, r: 4 },
  { x: 36, y: 35, r: -3 },
];
const MAPPED = [
  { x: 33, y: 4, r: 0 },
  { x: 33, y: 26, r: 0 },
  { x: 5, y: 51, r: 0 },
  { x: 61, y: 51, r: 0 },
  { x: 33, y: 76, r: 0 },
];
/** The mess the sketch has in it, as notes: gone once it's mapped */
const NOTES = [
  { x: 6, y: 39, r: -6 },
  { x: 70, y: 27, r: 5 },
  { x: 34, y: 84, r: -2 },
];
/** Map connectors between box edges, in a 160×110 viewBox (the canvas is 16:11) */
const LINKS = [
  "M78.4 20.9 V28.6",
  "M78.4 45.1 C78.4 50.6 33.6 49.5 33.6 56.1",
  "M78.4 45.1 C78.4 50.6 123.2 49.5 123.2 56.1",
  "M33.6 72.6 C33.6 78.1 78.4 77 78.4 83.6",
  "M123.2 72.6 C123.2 78.1 78.4 77 78.4 83.6",
];

/**
 * The flow on one canvas, at a given stage: 0 the sketch, 1 the map, 2 the built
 * screen over it. Decorative: the stage text beside it says the same in words.
 */
function Canvas({ stage, nodes, mess, shot }: { stage: number; nodes: FlowNode[]; mess: string[]; shot: ShotSpec }) {
  const mapped = stage >= 1;
  const motion = "transition-all duration-700 ease-standard motion-reduce:transition-none";
  return (
    <div
      aria-hidden
      className="relative aspect-[16/11] overflow-hidden rounded-surface border border-line bg-white shadow-shot [container-type:inline-size]"
    >
      <div
        className={cn(
          "bg-grid-ledger absolute inset-0 text-ink transition-opacity duration-700",
          mapped ? "opacity-[0.05]" : "opacity-[0.09]",
        )}
      />

      {/* Sketch: loose arrows that go nowhere in particular */}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className={cn("absolute inset-0 size-full text-ink/35", motion, mapped ? "opacity-0" : "opacity-100")}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeDasharray="3 3"
      >
        <path vectorEffect="non-scaling-stroke" d="M30 20 C45 30 40 33 45 37" />
        <path vectorEffect="non-scaling-stroke" d="M70 21 C72 40 60 38 57 44" />
        <path vectorEffect="non-scaling-stroke" d="M52 50 C60 62 70 55 74 61" />
        <path vectorEffect="non-scaling-stroke" d="M42 49 C30 58 25 55 22 64" />
        <path vectorEffect="non-scaling-stroke" d="M20 78 C40 95 70 92 76 75" />
      </svg>

      {/* Map: connectors draw in when this stage arrives (globals.css, "Service pages") */}
      <svg
        viewBox="0 0 160 110"
        className="pts-map absolute inset-0 size-full text-brand"
        data-on={mapped ? "" : undefined}
        fill="none"
        stroke="currentColor"
        strokeWidth="0.45"
      >
        {LINKS.map((d, i) => (
          <path key={d} className="draw-path" pathLength={1} d={d} style={{ "--i": i } as CSSProperties} />
        ))}
      </svg>

      {mess.map((m, i) => (
        <span
          key={m}
          className={cn(
            "absolute rounded-[3px] bg-[#fff4c2] px-[1.4cqi] py-[0.8cqi] text-[max(9px,1.5cqi)] font-medium text-[#6b5300] shadow-hairline",
            motion,
            mapped ? "scale-90 opacity-0" : "opacity-100",
          )}
          style={{ left: `${NOTES[i].x}%`, top: `${NOTES[i].y}%`, rotate: `${NOTES[i].r}deg` }}
        >
          {m}
        </span>
      ))}

      {nodes.map((n, i) => {
        const p = mapped ? MAPPED[i] : SKETCH[i];
        return (
          <div
            key={n.id}
            className={cn(
              "absolute w-[32%] rounded-[1.2cqi] border px-[1.6cqi] py-[1.2cqi]",
              motion,
              mapped ? "border-line bg-white shadow-hairline" : "border-dashed border-ink/40 bg-[#fffdf6]",
            )}
            style={{ left: `${p.x}%`, top: `${p.y}%`, rotate: `${p.r}deg` }}
          >
            <p className="line-clamp-2 text-[max(10px,1.75cqi)] font-semibold leading-tight text-ink">{n.title}</p>
            <p
              className={cn(
                "mt-[0.4cqi] truncate text-[max(9px,1.45cqi)] leading-tight transition-colors duration-700",
                mapped ? "text-brand" : "text-muted",
              )}
            >
              {mapped ? n.role : "?"}
            </p>
          </div>
        );
      })}

      {/* Built: the real screen settles over the map */}
      <div
        className={cn(
          "absolute inset-0 bg-white p-[3%]",
          motion,
          stage === 2 ? "opacity-100" : "pointer-events-none translate-y-3 opacity-0",
        )}
      >
        <Shot shot={{ ...shot, example: false }} sizes="(min-width: 1024px) 640px, 100vw" />
      </div>
    </div>
  );
}

/**
 * The Software page's signature: one purchase order, from how it works today,
 * to the map made in discovery, to the screen we build. Wide screens: the canvas
 * stays pinned while the three stages scroll past, and whichever stage is in the
 * middle of the screen sets the canvas. Phones and tablets: three stacked panels.
 */
export default function ProcessToSoftware({
  stages,
  nodes,
  mess,
  shot,
}: {
  stages: Stage[];
  nodes: FlowNode[];
  mess: string[];
  shot: ShotSpec;
}) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      {/* ── Wide screens: stages scroll past a pinned canvas ─────────── */}
      <div className="relative hidden lg:grid lg:grid-cols-12 lg:gap-12">
        <ol className="lg:col-span-5">
          {stages.map((s, i) => (
            <li
              key={s.id}
              ref={(el) => {
                refs.current[i] = el;
              }}
              data-index={i}
              className="flex min-h-[72svh] flex-col justify-center"
            >
              <div
                className={cn(
                  "max-w-[34ch] transition-opacity duration-(--dur-slow) ease-standard",
                  active === i ? "opacity-100" : "opacity-35",
                )}
              >
                <span
                  className={cn(
                    "flex size-10 items-center justify-center rounded-full border text-sm font-semibold tabular-nums transition-colors duration-(--dur-slow)",
                    active === i ? "border-brand bg-brand text-white" : "border-line-strong bg-white text-brand",
                  )}
                >
                  {i + 1}
                </span>
                <h3 className="mt-5 text-3xl font-semibold tracking-[-0.02em] text-ink">{s.title}</h3>
                <p className="mt-4 text-base text-ink-2 sm:text-lg">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="lg:col-span-7">
          <div className="sticky top-[max(6rem,calc(50svh-15rem))]">
            <Canvas stage={active} nodes={nodes} mess={mess} shot={shot} />
          </div>
        </div>
      </div>

      {/* ── Phones and tablets: one panel per stage ──────────────────── */}
      <ol className="space-y-14 lg:hidden">
        {stages.map((s, i) => (
          <li key={s.id} className="scroll-rise">
            <span className="flex size-10 items-center justify-center rounded-full border border-brand bg-white text-sm font-semibold text-brand tabular-nums">
              {i + 1}
            </span>
            <h3 className="mt-4 text-2xl font-semibold text-ink">{s.title}</h3>
            <p className="mt-3 max-w-prose text-base text-ink-2">{s.body}</p>
            <div className="mt-6">
              {i === 2 ? <Shot shot={shot} /> : <Canvas stage={i} nodes={nodes} mess={mess} shot={shot} />}
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}
