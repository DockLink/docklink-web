import DocLinkMark from "@/components/DocLinkMark";

type LogoProps = {
  className?: string;
  /** Display height of the mark in pixels; the wordmark scales with it */
  height?: number;
  /** Kept for call sites; the logo is inline SVG and text, so there is nothing to preload */
  priority?: boolean;
};

/** DocLink logo: vector mark and DOCLINK wordmark in solid brand blue, sharp at any size. */
export default function Logo({ className = "", height = 40 }: LogoProps) {
  return (
    <span className={`inline-flex items-center text-brand ${className}`} style={{ gap: height * 0.28 }}>
      <DocLinkMark height={height} width={Math.round(height * (862 / 775))} />
      <span
        className="font-display font-semibold leading-none tracking-[0.14em]"
        style={{ fontSize: height * 0.56 }}
      >
        DOCLINK
      </span>
      <span className="sr-only"> Technologies</span>
    </span>
  );
}
