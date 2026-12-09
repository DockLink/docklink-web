import type { SVGProps } from "react";

/*
  The DocLink mark (circuit "D" around a gear), redrawn as vector so it stays
  sharp at any size, including the hero's 13x zoom. Drawn in currentColor:
  set the colour with a text-* class on the element or a parent.

  Geometry lives in an 862 x 775 box; the gear's hole is centred at (452, 395).
*/

const TRACE = 30; // circuit traces, ring and gear
const OUTLINE = 48; // the D itself

// Gear outline: radius steps between root and tip around each tooth centre.
function gearPath(from: number, to: number) {
  const cx = 407, cy = 402, root = 222, tip = 258;
  const teeth = [-85, -42.5, 0, 42.5, 85];
  const radius = (a: number) => {
    const d = Math.min(...teeth.map((t) => Math.abs(a - t)));
    if (d <= 7) return tip;
    if (d < 11) return tip - ((d - 7) / 4) * (tip - root);
    return root;
  };
  const pts: string[] = [];
  for (let a = from; a <= to; a += 1) {
    const r = radius(a), rad = (a * Math.PI) / 180;
    pts.push(`${(cx + r * Math.cos(rad)).toFixed(1)} ${(cy + r * Math.sin(rad)).toFixed(1)}`);
  }
  return `M${pts.join("L")}`;
}

const GEAR = `${gearPath(-108, -11)}${gearPath(11, 86)}`;

/** The mark's paths, for use inside any <svg> using the 862 x 775 coordinate box. */
export function MarkPaths() {
  return (
    <g fill="none" stroke="currentColor" strokeLinejoin="round">
      {/* The D: dot, top, rounded right side, bottom */}
      <circle cx="48" cy="52" r="46" fill="currentColor" stroke="none" />
      <path d="M60 52H686A150 150 0 0 1 836 202V596A150 150 0 0 1 686 746H390" strokeWidth={OUTLINE} />

      <g strokeWidth={TRACE}>
        {/* Three circuit traces, each ending in a pad */}
        <circle cx="142" cy="405" r="38" />
        <path d="M142 443V555L249 662V770" />
        <circle cx="235" cy="190" r="38" />
        <path d="M235 228V520L327 612V770" />
        <circle cx="326" cy="298" r="38" />
        {/* Third trace becomes the D's left side; the ring closes against it */}
        <path d="M326 336V500L405 579V770" />
        <path d="M402 288A118 118 0 1 1 369 478" />

        {/* Gear, with a gap on the right where the connector leaves */}
        <path d={GEAR} />
        <path d="M585 405H677" />
        <circle cx="715" cy="405" r="38" />
      </g>
    </g>
  );
}

/** Mark only. Width:height is 862:775. */
export default function DocLinkMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 862 775" aria-hidden focusable="false" {...props}>
      <MarkPaths />
    </svg>
  );
}
