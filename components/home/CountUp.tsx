"use client";

import { useEffect, useRef } from "react";

/**
 * "20+", "99.9%", "1,248", "LKR 490k" → the parts to count. Anything else stays still:
 * ranges ("2–6 wks"), labels ("Phase 2"), zero ("LKR 0"), since counting those reads wrong.
 */
export function parseCount(value: string) {
  const m = value.match(/^(\D*?)(\d{1,3}(?:,\d{3})+|\d+)(\.\d+)?(\D*)$/);
  if (!m) return null;
  const [, prefix, whole, fraction = "", suffix] = m;
  // Before the number: nothing, a currency sign or a currency code ("LKR ", "Rs. ", "$")
  if (!/^(?:[A-Z]{2,3}\.?\s?|Rs\.?\s?|[$€£₹]\s?)?$/.test(prefix)) return null;
  const target = Number(whole.replace(/,/g, "") + fraction);
  if (!(target > 0)) return null;
  const decimals = fraction ? fraction.length - 1 : 0;
  const grouped = whole.includes(",");
  const format = (n: number) =>
    prefix +
    n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals, useGrouping: grouped }) +
    suffix;
  return { target, format };
}

/**
 * Counts a figure up from zero the first time it scrolls into view, once.
 * The server renders the final value, so it reads correctly without JavaScript, for
 * crawlers, and for visitors who prefer reduced motion (no counting at all).
 * A figure already on screen when the page loads keeps its final value, and one the
 * visitor jumps past is put back to its final value. Screen readers get the static value.
 */
export default function CountUp({ value, duration = 1200 }: { value: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const parsed = parseCount(value);
    if (!el || !parsed || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const { target, format } = parsed;
    let raf = 0;
    let armed = false;
    const finish = () => {
      io.disconnect();
      passed.disconnect();
      el.textContent = value;
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!armed) {
          armed = true;
          // On screen (or already scrolled past) when the page loads: leave the real value
          if (entry.isIntersecting || entry.boundingClientRect.bottom < 0) return finish();
          el.textContent = format(0);
          return;
        }
        // Count once at least half of it is on screen
        if (!entry.isIntersecting || entry.intersectionRatio < 0.5) {
          // Left the screen upward without counting (it was never half in view): real value
          if (!entry.isIntersecting && entry.boundingClientRect.bottom < 0) finish();
          return;
        }
        io.disconnect();
        passed.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - t, 3); // ease-out cubic
          el.textContent = t < 1 ? format(target * eased) : value;
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: [0, 0.5] },
    );

    // A jump past it (an in-page link, a fast fling) never crosses into view, so the
    // observer above never hears of it. This one watches the screen plus everything
    // above it: when the figure turns up above the screen uncounted, show the real value.
    const passed = new IntersectionObserver(
      ([entry]) => {
        if (armed && entry.isIntersecting && entry.boundingClientRect.bottom < 0) finish();
      },
      { rootMargin: "100000px 0px 0px 0px" },
    );

    io.observe(el);
    passed.observe(el);
    return () => {
      io.disconnect();
      passed.disconnect();
      cancelAnimationFrame(raf);
      el.textContent = value;
    };
  }, [value, duration]);

  return (
    <>
      <span ref={ref} aria-hidden className="tabular-nums">
        {value}
      </span>
      <span className="sr-only">{value}</span>
    </>
  );
}
