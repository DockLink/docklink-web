import { cn } from "./cn";

/**
 * The navy hero band behind product, service and case-study heroes: the hero gradient,
 * a faint spreadsheet grid and the large faint DocLink gear at the edge. Absolutely
 * positioned: the caller sets where it ends with `className` (e.g. bottom-[30%]), so a
 * screenshot or diagram can sit across its lower edge.
 */
export default function NavyHeroBackdrop({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("absolute inset-x-0 top-0 -z-10 overflow-hidden bg-gradient-hero", className)}>
      {/* Spreadsheet grid, faint, like the closing band */}
      <div className="bg-grid-ledger absolute inset-0 text-white opacity-[0.06] [mask-image:radial-gradient(70%_80%_at_85%_20%,black,transparent)]" />
      {/* The DocLink gear, large and faint at the edge: the home hero's mark */}
      {/* eslint-disable-next-line @next/next/no-img-element -- decorative, CSS-sized; next/image adds nothing */}
      <img
        src="/hero/doclink-mark.png"
        alt=""
        width={1280}
        height={1160}
        decoding="async"
        className="absolute -right-40 -top-24 w-[34rem] max-w-none opacity-[0.07] lg:-right-24 lg:w-[40rem]"
      />
    </div>
  );
}
