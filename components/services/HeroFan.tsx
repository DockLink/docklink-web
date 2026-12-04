import type { CSSProperties } from "react";
import Shot from "@/components/products/Shot";
import { heroShotFor } from "@/components/products/shots";

/*
  Where each screen lands (box, tilt r), where it starts so all three begin
  stacked in the middle (fx / fy), and how far it drifts as the page scrolls (dx / dy).
*/
const CARDS = [
  { slug: "software", name: "Software", box: "left-0 top-6 z-0 w-[86%]", r: "-5deg", fx: "2.5rem", fy: "5rem", dx: "-1.5rem", dy: "-1.25rem", delay: 520 },
  { slug: "web", name: "Web", box: "-right-6 top-36 z-10 w-[80%]", r: "4deg", fx: "-2.5rem", fy: "0rem", dx: "2rem", dy: "0.75rem", delay: 640 },
  { slug: "mobile", name: "Mobile", box: "left-[14%] top-44 z-20 w-[8.5rem]", r: "-3deg", fx: "8rem", fy: "-1rem", dx: "-0.75rem", dy: "2.5rem", delay: 760 },
];

/**
 * The /services hero's picture: one example screen per service, fanned out.
 * On load they spread from a stack (after the copy has risen in), then drift
 * apart a little as the page scrolls (globals.css, "Service pages, second pass").
 * Decorative: the service links beside it say the same thing. Wide screens only.
 */
export default function HeroFan() {
  return (
    <div aria-hidden className="relative h-[27rem]">
      {CARDS.map((c) => {
        const shot = { ...heroShotFor(c.slug, c.name), example: false };
        if (!shot.src) return null;
        return (
          <div key={c.slug} className={`fan-drift absolute ${c.box}`} style={{ "--dx": c.dx, "--dy": c.dy } as CSSProperties}>
            <div
              className="fan-card"
              style={{ "--r": c.r, "--fx": c.fx, "--fy": c.fy, "--enter-delay": `${c.delay}ms` } as CSSProperties}
            >
              <Shot shot={shot} sizes={shot.phone ? "136px" : "420px"} loading="eager" />
            </div>
          </div>
        );
      })}
      <p className="absolute -bottom-2 right-0 text-xs text-on-navy-muted">Example screens, made for this page</p>
    </div>
  );
}
