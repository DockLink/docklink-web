"use client";

import { useEffect, useRef } from "react";

/** Same condition as the `.scroll-hero` motion block in globals.css. Keep them in step. */
const MOTION_QUERY = "(prefers-reduced-motion: no-preference) and (min-width: 768px)";

/**
 * Drives the home hero's scroll story. While the hero is pinned it writes the
 * scroll progress (0–1) to `--p` on the section; every fade, move and zoom is
 * in globals.css (.scroll-hero). Nothing runs on phones or for reduced motion:
 * those visitors get the still layout.
 */
export default function ScrollHeroProgress() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = ref.current?.closest<HTMLElement>(".scroll-hero");
    if (!section) return;

    const mq = window.matchMedia(MOTION_QUERY);
    let raf = 0;
    let inView = true;
    let shown = 0; // eased progress, so moves glide rather than step

    const tick = () => {
      raf = 0;
      if (!inView || !mq.matches) return;

      const rect = section.getBoundingClientRect();
      const travel = rect.height - window.innerHeight;
      const target = travel > 0 ? Math.min(1, Math.max(0, -rect.top / travel)) : 0;
      shown += (target - shown) * 0.18;
      if (Math.abs(target - shown) < 0.0005) shown = target;
      section.style.setProperty("--p", shown.toFixed(4));
      section.toggleAttribute("data-copy-hidden", shown > 0.25);
      // Camera push into the gear: the mark's glow fades out first (globals.css, frame rate)
      section.toggleAttribute("data-zooming", shown > 0.6);

      // Keep easing until we catch up; scroll events restart the loop after that
      if (shown !== target) raf = requestAnimationFrame(tick);
    };
    const run = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) run();
    });
    io.observe(section);

    const start = () => {
      if (!mq.matches) {
        section.style.removeProperty("--p");
        section.removeAttribute("data-copy-hidden");
        section.removeAttribute("data-zooming");
        return;
      }
      run();
    };
    start();
    mq.addEventListener("change", start);
    window.addEventListener("scroll", run, { passive: true });
    window.addEventListener("resize", run);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      mq.removeEventListener("change", start);
      window.removeEventListener("scroll", run);
      window.removeEventListener("resize", run);
    };
  }, []);

  return <span ref={ref} hidden />;
}
