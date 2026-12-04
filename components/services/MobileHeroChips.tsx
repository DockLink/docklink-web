import type { CSSProperties } from "react";

/*
  What the app is doing, as small notices around the hero phone. Each pops in
  after the phone has settled, then drifts outward a little as the page scrolls
  (globals.css, "Service pages, second pass"). Decorative: the hero copy and
  facts say the same in words. Wide screens only, where there's room beside the phone.
*/
const CHIPS = [
  {
    text: "Signature saved",
    tone: "bg-[#ecfdf3] text-[#15803d]",
    box: "-left-52 top-[18%]",
    dx: "-1.5rem",
    dy: "-1rem",
    delay: 1350,
  },
  {
    text: "Job synced to the office",
    tone: "bg-[#fff1e8] text-[#c2410c]",
    box: "-right-60 top-[27%]",
    dx: "1.5rem",
    dy: "0",
    delay: 1600,
  },
  {
    text: "Photo added, 2 of 3",
    tone: "bg-brand-soft text-brand",
    box: "-left-48 top-[64%]",
    dx: "-1.25rem",
    dy: "1rem",
    delay: 1850,
  },
];

export default function MobileHeroChips() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 hidden lg:block">
      {CHIPS.map((c) => (
        <div
          key={c.text}
          className={`chip-drift absolute ${c.box}`}
          style={{ "--dx": c.dx, "--dy": c.dy } as CSSProperties}
        >
          <div
            className="chip-pop flex items-center gap-2.5 whitespace-nowrap rounded-xl bg-white py-2 pl-2 pr-3.5 text-sm font-medium text-ink shadow-shot ring-1 ring-line"
            style={{ "--enter-delay": `${c.delay}ms` } as CSSProperties}
          >
            <span className={`flex size-7 items-center justify-center rounded-lg ${c.tone}`}>
              <svg viewBox="0 0 12 12" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M2.5 6.5l2.2 2.2 4.8-5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            {c.text}
          </div>
        </div>
      ))}
    </div>
  );
}
