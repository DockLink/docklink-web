import ProductShot from "@/components/ui/ProductShot";
import { cn } from "@/components/ui/cn";
import type { ShotSpec } from "./shots";

// Rendered widths: phone frame ≤ 300px; desktop shots are at most the 1136px container
const PHONE_SIZES = "300px";
const DESKTOP_SIZES = "(min-width: 1200px) 1136px, 100vw";

/** A product screenshot: desktop at 16:10 in a browser frame, phone screens at phone size. */
export default function Shot({
  shot,
  priority,
  loading,
  sizes,
  className,
}: {
  shot: ShotSpec;
  priority?: boolean;
  loading?: "eager" | "lazy";
  sizes?: string;
  className?: string;
}) {
  if (shot.phone) {
    return (
      <div className={cn("mx-auto w-full max-w-[260px]", className)}>
        <ProductShot
          device="phone"
          label={shot.label}
          src={shot.src}
          expectedPath={shot.path}
          priority={priority}
          loading={loading}
          sizes={sizes ?? PHONE_SIZES}
        />
      </div>
    );
  }
  return (
    <ProductShot
      label={shot.label}
      src={shot.src}
      expectedPath={shot.path}
      browserUrl={shot.url}
      ratio="16 / 10"
      priority={priority}
      loading={loading}
      sizes={sizes ?? DESKTOP_SIZES}
      className={className}
    />
  );
}
