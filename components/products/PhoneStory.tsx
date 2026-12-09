"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import ProductShot from "@/components/ui/ProductShot";
import { cn } from "@/components/ui/cn";
import type { ShotSpec } from "./shots";

export type PhoneStoryItem = { id: string; label: string; title: string; body: string; shot: ShotSpec };

/**
 * The Doctor App page's signature: one phone pinned in the middle of the screen
 * while the features scroll past on alternating sides. Whichever feature is in
 * the middle of the screen is full ink and its screen shows in the phone
 * (crossfade; instant under reduced motion). Wide screens only: phones and
 * tablets get each feature with its own phone, stacked.
 */
export default function PhoneStory({ items }: { items: PhoneStoryItem[] }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        }
      },
      // A thin band across the middle of the screen: the feature crossing it is the active one
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      {/* ── Wide screens: pinned phone, features either side ─────────── */}
      <div
        className="relative hidden lg:grid lg:grid-cols-[minmax(0,1fr)_18rem_minmax(0,1fr)] lg:gap-x-16"
        style={{ gridTemplateRows: `repeat(${items.length}, minmax(0, auto))` } as CSSProperties}
      >
        <div className="col-start-2 row-span-full row-start-1">
          <div className="sticky top-[max(5.5rem,calc(50svh-19.5rem))] py-4">
            {/* One frame; the screens crossfade inside it. Hidden from screen readers (each screen's
                content is in the feature text beside it); the alt text is for image search. */}
            <div
              aria-hidden
              className="relative mx-auto aspect-[9/19.5] w-[min(18rem,calc((100svh-7rem)*0.4615))] overflow-hidden rounded-device border-[6px] border-ink bg-surface-2 shadow-shot"
            >
              {items.map((it, i) =>
                it.shot.src ? (
                  <Image
                    key={it.id}
                    src={it.shot.src}
                    alt={it.shot.label}
                    fill
                    sizes="288px"
                    className={cn(
                      "object-cover object-top transition-opacity duration-(--dur-slow) ease-standard",
                      active === i ? "opacity-100" : "opacity-0",
                    )}
                  />
                ) : null,
              )}
            </div>
          </div>
        </div>

        {items.map((it, i) => (
          <div
            key={it.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            data-index={i}
            className={cn(
              "flex min-h-[78svh] flex-col justify-center",
              i % 2 === 0 ? "col-start-1 items-end text-right" : "col-start-3",
            )}
            style={{ gridRowStart: i + 1 }}
          >
            <div
              className={cn(
                "max-w-[30ch] transition-opacity duration-(--dur-slow) ease-standard",
                active === i ? "opacity-100" : "opacity-35",
              )}
            >
              <p className="text-sm font-medium text-brand">{it.label}</p>
              <h3 className="mt-3 text-3xl font-semibold tracking-[-0.02em] text-ink">{it.title}</h3>
              <p className="mt-4 text-base text-ink-2 sm:text-lg">{it.body}</p>
            </div>
          </div>
        ))}
      </div>

      {/* ── Phones and tablets: each feature with its own screen ─────── */}
      <ul className="space-y-16 lg:hidden">
        {items.map((it, i) => (
          <li
            key={it.id}
            className="scroll-rise grid items-center gap-8 sm:grid-cols-2 sm:gap-10"
            style={{ "--rise-i": 0 } as CSSProperties}
          >
            <div className={cn(i % 2 === 1 && "sm:order-2")}>
              <p className="text-sm font-medium text-brand">{it.label}</p>
              <h3 className="mt-2 text-2xl font-semibold text-ink">{it.title}</h3>
              <p className="mt-3 max-w-prose text-base text-ink-2">{it.body}</p>
            </div>
            <div className="mx-auto w-full max-w-[220px]">
              <ProductShot device="phone" label={it.shot.label} src={it.shot.src} expectedPath={it.shot.path} sizes="220px" />
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
