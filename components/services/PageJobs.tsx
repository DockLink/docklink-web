"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { cn } from "@/components/ui/cn";

type Job = { id: string; region: number[]; title: string; body: string };

/** The example page in a slim browser frame, with a marker on each part */
function Page({ src, url, jobs, active }: { src: string; url: string; jobs: Job[]; active: number | null }) {
  return (
    <figure className="relative overflow-hidden rounded-surface border border-line bg-white shadow-shot">
      <div aria-hidden className="flex items-center gap-3 border-b border-line px-4 py-2.5">
        <span className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
        </span>
        <span className="mx-auto rounded-full bg-surface px-4 py-1 text-xs text-muted">{url}</span>
        <span className="rounded-full bg-ink/85 px-2.5 py-0.5 text-xs font-medium text-white">Example</span>
      </div>
      <div className="relative aspect-[1280/736]">
        <Image
          src={src}
          alt="Example website for a dental clinic in Kandy: headline, booking and WhatsApp buttons, three short facts and the next free appointment times"
          fill
          sizes="(min-width: 1024px) 660px, 100vw"
          className="object-cover object-top"
        />
        {jobs.map((j, i) => {
          const [x, y, w, h] = j.region;
          const on = active === null || active === i;
          return (
            <span
              key={j.id}
              aria-hidden
              className={cn(
                "absolute rounded-[6px] transition-all duration-(--dur-slow) ease-standard motion-reduce:transition-none",
                active === i ? "bg-brand/8 ring-2 ring-brand ring-offset-2" : "ring-0",
              )}
              style={{ left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%` } as CSSProperties}
            >
              <span
                className={cn(
                  "absolute -top-1 left-0 flex size-5 -translate-y-full items-center justify-center rounded-full text-[10px] sm:size-6 sm:text-xs font-semibold tabular-nums shadow-hairline transition-all duration-(--dur-slow) motion-reduce:transition-none",
                  active === i ? "bg-brand text-white" : "bg-white text-brand ring-1 ring-brand/40",
                  !on && "opacity-60",
                )}
              >
                {i + 1}
              </span>
            </span>
          );
        })}
      </div>
    </figure>
  );
}

/**
 * The Web page's signature: an example landing page, annotated. Wide screens:
 * the page stays pinned while the notes scroll past, and the note in the middle
 * of the screen outlines its part of the page. Phones: the page once with every
 * marker shown, then the notes as a list. The numbers only pair each note with
 * its marker.
 */
export default function PageJobs({ jobs, src, url }: { jobs: Job[]; src: string; url: string }) {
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
      <div className="relative hidden lg:grid lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <div className="sticky top-[max(6rem,calc(50svh-12rem))]">
            <Page src={src} url={url} jobs={jobs} active={active} />
          </div>
        </div>
        <ol className="lg:col-span-5">
          {jobs.map((j, i) => (
            <li
              key={j.id}
              ref={(el) => {
                refs.current[i] = el;
              }}
              data-index={i}
              className="flex min-h-[52svh] flex-col justify-center"
            >
              <div
                className={cn(
                  "flex max-w-[32ch] gap-4 transition-opacity duration-(--dur-slow) ease-standard",
                  active === i ? "opacity-100" : "opacity-35",
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    "flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold tabular-nums transition-colors duration-(--dur-slow)",
                    active === i ? "bg-brand text-white" : "bg-white text-brand ring-1 ring-brand/40",
                  )}
                >
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-2xl font-semibold tracking-[-0.01em] text-ink">{j.title}</h3>
                  <p className="mt-3 text-base text-ink-2 sm:text-lg">{j.body}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="lg:hidden">
        <div className="scroll-rise">
          <Page src={src} url={url} jobs={jobs} active={null} />
        </div>
        <ol className="mt-10 space-y-6">
          {jobs.map((j, i) => (
            <li key={j.id} className="flex gap-4">
              <span
                aria-hidden
                className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand text-xs font-semibold text-white tabular-nums"
              >
                {i + 1}
              </span>
              <div>
                <h3 className="text-lg font-semibold text-ink">{j.title}</h3>
                <p className="mt-1 text-base text-ink-2">{j.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
