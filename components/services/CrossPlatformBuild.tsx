import Shot from "@/components/products/Shot";
import type { ShotSpec } from "@/components/products/shots";

const phone = (name: string, label: string): ShotSpec => ({
  label,
  path: `public/screens/${name}.png`,
  src: `/screens/${name}.png`,
  phone: true,
});

const IOS = phone("mobile-hero", "Example field app on iPhone");
const ANDROID = phone("mobile-hero-android", "The same example app on Android");

/**
 * One codebase, two stores: the code in the middle, and the same app on an
 * iPhone and an Android phone. As the section scrolls in, the phones slide out
 * from behind the code to either side (globals.css, "Service pages, second
 * pass"); without scroll timelines they simply sit in place.
 * Phones: the two side by side, the code under them.
 */
export default function CrossPlatformBuild() {
  return (
    <div className="xp-stage relative overflow-hidden rounded-surface border border-line bg-surface px-4 pb-10 pt-12 sm:px-10 sm:pb-14 sm:pt-16">
      <span className="absolute right-3 top-3 rounded-full bg-ink/85 px-2.5 py-0.5 text-xs font-medium text-white sm:right-4 sm:top-4">
        Example
      </span>

      <div className="flex items-start justify-center gap-4 sm:gap-28 lg:gap-56">
        <figure className="xp-phone-l w-[9.5rem] sm:w-[14rem]">
          <Shot shot={IOS} sizes="224px" />
          <figcaption className="mt-4 text-center text-sm font-medium text-ink">iPhone</figcaption>
        </figure>
        <figure className="xp-phone-r w-[9.5rem] sm:w-[14rem]">
          <Shot shot={ANDROID} sizes="224px" />
          <figcaption className="mt-4 text-center text-sm font-medium text-ink">Android</figcaption>
        </figure>
      </div>

      {/* Outer box positions; inner .xp-card animates (both would use transform) */}
      <div className="relative z-10 mx-auto mt-8 w-fit sm:absolute sm:left-1/2 sm:top-[42%] sm:mt-0 sm:-translate-x-1/2 sm:-translate-y-1/2">
        <div className="xp-card rounded-xl bg-[#1c1917] px-5 py-4 text-white shadow-shot">
          <p className="text-sm font-semibold">One codebase</p>
          <pre className="mt-2 font-mono text-xs leading-relaxed text-[#d6d3d1]">
            <span className="text-[#a8a29e]">{"// jobs_screen.dart"}</span>
            {"\n"}
            <span className="text-[#fdba74]">JobsScreen</span>
            {"(\n  day: today,\n  offline: true,\n)"}
          </pre>
        </div>
      </div>
    </div>
  );
}
