"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * One-shot reveals for any element marked `data-reveal`. CSS in globals.css
 * (the "Reveal once" block) owns the look: it styles `[data-reveal="armed"]`
 * as the starting state and transitions to the resting state when the
 * attribute becomes "shown".
 *
 * Elements are only armed when they start below the fold, so nothing on
 * screen at load ever blinks out. Without JS, with reduced motion, or before
 * this runs, every element simply shows its resting state.
 */
export default function RevealOnce() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.reveal = "shown";
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -15% 0px" },
    );

    // Measure everything first, then write: interleaving would force a layout per element
    const vh = window.innerHeight;
    const below = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]")).filter(
      (el) => el.dataset.reveal !== "shown" && el.getBoundingClientRect().top >= vh, // on screen or above: leave at rest
    );
    for (const el of below) {
      el.dataset.reveal = "armed";
      io.observe(el);
    }

    return () => io.disconnect();
  }, [pathname]);

  return null;
}
