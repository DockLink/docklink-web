import ProductShot from "@/components/ui/ProductShot";
import { cn } from "@/components/ui/cn";
import type { ShotSpec } from "./shots";

// Rendered widths: phone frame ≤ 300px; desktop shots are at most the 1136px container
const PHONE_SIZES = "300px";
const DESKTOP_SIZES = "(min-width: 1200px) 1136px, 100vw";

/**
 * Says a screen is an example of client work (a fictional business), so it can't be
 * mistaken for a real portfolio piece. Sits on the browser bar, or under a phone.
 */
function ExampleTag({ phone }: { phone?: boolean }) {
  return (
    <span
      className={cn(
        "pointer-events-none absolute z-10 rounded-full bg-ink/85 px-2.5 py-1 text-xs font-medium text-white shadow-hairline",
        phone ? "-bottom-3 left-1/2 -translate-x-1/2" : "right-3 top-3 sm:right-4 sm:top-4",
      )}
    >
      Example
    </span>
  );
}

/** A product screenshot: desktop at 16:10 in a browser frame, phone screens at phone size. */
export default function Shot(props: Parameters<typeof ShotFrame>[0]) {
  if (!props.shot.example) return <ShotFrame {...props} />;
  return (
    <div className={cn("relative", props.shot.phone && "mx-auto w-full max-w-[260px]")}>
      <ShotFrame {...props} />
      <ExampleTag phone={props.shot.phone} />
    </div>
  );
}

function ShotFrame({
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
