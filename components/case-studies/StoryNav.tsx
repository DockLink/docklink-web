"use client";

import { useEffect, useState } from "react";
import { cn } from "@/components/ui/cn";

/**
 * "In this story": the section headings as anchor links, with the one being read
 * marked (aria-current). Server-rendered as plain links; this only adds the marker.
 */
export default function StoryNav({ items }: { items: { id: string; heading: string }[] }) {
  const [current, setCurrent] = useState<string | null>(null);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const els = items.map((item) => document.getElementById(item.id)).filter((el): el is HTMLElement => Boolean(el));
    // A section counts as "being read" while it crosses a band near the top third of the screen
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setCurrent(entry.target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    for (const el of els) io.observe(el);
    return () => io.disconnect();
  }, [items]);

  return (
    <nav aria-label="In this story">
      <p className="text-sm font-medium text-subtle">In this story</p>
      <ol className="mt-3 space-y-1 border-l border-line">
        {items.map((item) => {
          const on = current === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={on ? "location" : undefined}
                className={cn(
                  "-ml-px block border-l-2 py-1.5 pl-4 text-sm transition-colors duration-(--dur-fast)",
                  on ? "border-brand font-medium text-ink" : "border-transparent text-muted hover:text-ink active:text-ink",
                )}
              >
                {item.heading}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
