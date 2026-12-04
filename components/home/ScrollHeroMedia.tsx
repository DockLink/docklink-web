"use client";

import { useEffect, useRef } from "react";

/** Same condition as the `.scroll-hero` motion block in globals.css. Keep them in step. */
const MOTION_QUERY = "(prefers-reduced-motion: no-preference) and (min-width: 768px)";

/** Share of the pinned scroll the video plays over; the rest is the product shot's moment. */
const VIDEO_SHARE = 0.85;

/**
 * Drives the home hero's scroll story. While the hero is pinned it writes the
 * scroll progress (0–1) to `--p` on the section, which the CSS uses to fade and
 * move the copy, wordmark and product shot, and it scrubs the video to match.
 * Scrolling up plays it backwards. Nothing runs on phones or for reduced motion:
 * those visitors get the still layout.
 */
export default function ScrollHeroMedia({ src, poster }: { src: string; poster: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    const section = video?.closest<HTMLElement>(".scroll-hero");
    if (!video || !section) return;

    const mq = window.matchMedia(MOTION_QUERY);
    let raf = 0;
    let inView = true;
    let shown = 0; // eased progress, so seeks and fades glide rather than step
    let objectUrl: string | null = null;
    let loaded = false;

    // Browsers keep showing the poster until the first seek; take it as soon as frames exist
    const showFrame = () => {
      if (video.currentTime === 0) video.currentTime = 0.001;
    };
    video.addEventListener("loadeddata", showFrame);

    const load = async () => {
      if (loaded) return;
      loaded = true;
      // Whole file in memory: seeking a blob never waits on the network
      try {
        const res = await fetch(src);
        if (!res.ok) throw new Error(String(res.status));
        objectUrl = URL.createObjectURL(await res.blob());
        video.src = objectUrl;
      } catch {
        video.src = src;
      }
    };

    const tick = () => {
      raf = 0;
      if (!inView || !mq.matches) return;

      const rect = section.getBoundingClientRect();
      const travel = rect.height - window.innerHeight;
      const target = travel > 0 ? Math.min(1, Math.max(0, -rect.top / travel)) : 0;
      shown += (target - shown) * 0.18;
      if (Math.abs(target - shown) < 0.0005) shown = target;
      section.style.setProperty("--p", shown.toFixed(4));
      section.toggleAttribute("data-copy-hidden", shown > 0.2);

      if (video.readyState >= 1 && Number.isFinite(video.duration)) {
        const t = Math.min(1, shown / VIDEO_SHARE) * (video.duration - 0.05);
        if (!video.seeking && Math.abs(video.currentTime - t) > 0.016) video.currentTime = t;
      }
      raf = requestAnimationFrame(tick);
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
        return;
      }
      void load();
      run();
    };
    start();
    mq.addEventListener("change", start);

    return () => {
      cancelAnimationFrame(raf);
      video.removeEventListener("loadeddata", showFrame);
      io.disconnect();
      mq.removeEventListener("change", start);
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [src]);

  return (
    <video
      ref={videoRef}
      className="scroll-hero-video absolute inset-0 size-full object-cover"
      poster={poster}
      muted
      playsInline
      preload="none"
      aria-hidden
      tabIndex={-1}
    />
  );
}
