import Image from "next/image";
import { ImageIcon } from "lucide-react";
import { cn } from "./cn";

type ProductShotProps = {
  /** Path under /public. Leave empty until the real screenshot exists: a labelled placeholder renders instead. */
  src?: string;
  /** What the screenshot shows, e.g. "ERP inventory screen". Used as alt text and the placeholder label. */
  label: string;
  /** Where the file should go, shown on the placeholder so it's easy to supply */
  expectedPath?: string;
  /** CSS aspect ratio, e.g. "16 / 10" for desktop, "9 / 19.5" for a phone */
  ratio?: string;
  device?: "desktop" | "phone";
  caption?: string;
  /**
   * Desktop only: draw a slim browser window (three dots and this address) above the
   * screenshot, inside the same ratio. The bar takes 1/20 of the width, so a 16:10 slot
   * leaves a 1280×736-proportioned image area (what scripts/build-mock-screens.sh renders).
   */
  browserUrl?: string;
  priority?: boolean;
  /** Override lazy loading, e.g. "eager" for a shot that's on screen but clipped (clip-path hides it from lazy-load) */
  loading?: "eager" | "lazy";
  sizes?: string;
  className?: string;
};

/**
 * The only way product visuals appear on the site: a real screenshot from /public,
 * or an honest placeholder. Never a hand-drawn imitation of the UI.
 */
export default function ProductShot({
  src,
  label,
  expectedPath,
  ratio = "16 / 10",
  device = "desktop",
  caption,
  browserUrl,
  priority,
  loading,
  sizes = "(min-width: 1200px) 1136px, 100vw",
  className,
}: ProductShotProps) {
  const phone = device === "phone";
  const framed = !phone && Boolean(browserUrl);

  const image = src ? (
    <Image
      src={src}
      alt={label}
      fill
      priority={priority}
      loading={priority ? undefined : loading}
      sizes={sizes}
      className="object-cover object-top"
    />
  ) : null;

  return (
    <figure className={cn(phone && "mx-auto w-full max-w-[300px]", className)}>
      <div
        className={cn(
          "relative overflow-hidden bg-surface-2 shadow-shot",
          // Border colour and width are set per device so the classes never compete
          phone ? "rounded-device border-[6px] border-ink" : "rounded-surface border border-line",
          framed && "flex flex-col",
        )}
        style={{ aspectRatio: phone && ratio === "16 / 10" ? "9 / 19.5" : ratio }}
      >
        {framed && (
          // Decorative window chrome; the image's alt text already says what this is
          <div
            aria-hidden
            className="relative flex shrink-0 items-center border-b border-line bg-white px-[2.5%]"
            style={{ aspectRatio: "20 / 1" }}
          >
            <span className="flex gap-[0.6em] text-[clamp(5px,1.1vw,8px)]">
              <span className="size-[1em] rounded-full bg-[#ff5f57]" />
              <span className="size-[1em] rounded-full bg-[#febc2e]" />
              <span className="size-[1em] rounded-full bg-[#28c840]" />
            </span>
            <span className="absolute left-1/2 hidden h-[58%] w-[42%] -translate-x-1/2 items-center justify-center truncate rounded-full bg-surface px-3 text-xs text-muted sm:flex">
              {browserUrl}
            </span>
          </div>
        )}
        {framed && image ? (
          <div className="relative min-h-0 flex-1">{image}</div>
        ) : image ? (
          image
        ) : (
          <div
            role="img"
            aria-label={`Placeholder: ${label}`}
            className={cn(
              "flex flex-col items-center justify-center gap-2 p-6 text-center",
              framed ? "relative min-h-0 flex-1" : "absolute inset-0",
            )}
            style={{
              backgroundImage:
                "repeating-linear-gradient(135deg, transparent 0 11px, rgb(11 26 51 / 0.045) 11px 12px)",
            }}
          >
            <ImageIcon aria-hidden className="size-6 text-subtle" strokeWidth={1.5} />
            <p className="text-sm font-medium text-ink">Screenshot needed</p>
            <p className="max-w-[28ch] text-sm text-muted">{label}</p>
            {expectedPath && <p className="mt-1 text-xs text-subtle">{expectedPath}</p>}
          </div>
        )}
      </div>
      {caption && <figcaption className="mt-3 text-sm text-muted">{caption}</figcaption>}
    </figure>
  );
}
