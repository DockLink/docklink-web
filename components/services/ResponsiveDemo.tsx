import Shot from "@/components/products/Shot";
import type { ShotSpec } from "@/components/products/shots";
import { Section } from "@/components/ui/Section";
import { Heading, Text } from "@/components/ui/Typography";

/**
 * A tiny live copy of the example clinic page. Its layout is set by container
 * queries, so it reflows on its own as the frame around it narrows.
 */
function MiniPage() {
  return (
    <div className="rdemo-page bg-white text-[#56706a]">
      <div className="flex items-center gap-4 border-b border-[#e3e8e4] px-[4cqi] py-3">
        <span className="flex items-center gap-2 font-semibold text-[#14302b]">
          <span className="size-5 rounded-[50%_50%_50%_4px] bg-[#1f7a5c]" />
          Lakeview Dental
        </span>
        <span className="ml-auto hidden gap-5 text-sm text-[#14302b] @[48rem]:flex">
          <span>Treatments</span>
          <span>Our dentists</span>
          <span>Prices</span>
        </span>
        <span className="ml-auto rounded-full bg-[#1f7a5c] px-3.5 py-1.5 text-xs font-semibold text-white @[48rem]:ml-0">
          Book a visit
        </span>
      </div>
      <div className="grid gap-6 px-[4cqi] py-8 @[48rem]:grid-cols-2 @[48rem]:items-center @[48rem]:gap-10 @[48rem]:py-12">
        <div>
          <span className="inline-block rounded-full bg-[#eaf4ef] px-3 py-1 text-xs font-semibold text-[#1f7a5c]">
            Open today until 8 pm
          </span>
          <p className="mt-4 text-2xl font-bold leading-tight tracking-[-0.02em] text-[#14302b] @[30rem]:text-3xl @[60rem]:text-4xl">
            Gentle dental care, right by Kandy Lake
          </p>
          <p className="mt-3 text-sm @[30rem]:text-base">Check-ups, cleaning, braces and implants for the whole family.</p>
          <div className="mt-5 flex flex-col gap-2 @[30rem]:flex-row">
            <span className="rounded-full bg-[#1f7a5c] px-5 py-2.5 text-center text-sm font-semibold text-white">Book a visit</span>
            <span className="rounded-full border border-[#25a35a] px-5 py-2.5 text-center text-sm font-semibold text-[#1b7f44]">
              Message us on WhatsApp
            </span>
          </div>
        </div>
        <div className="relative h-40 overflow-hidden rounded-2xl bg-[linear-gradient(160deg,#cfe6dc,#9cc9b6_55%,#6aa88f)] @[48rem]:h-64">
          <div className="absolute inset-x-3 bottom-3 rounded-xl bg-white p-3 text-xs shadow-lg">
            <p className="font-semibold text-[#14302b]">Next free times, Thursday</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {["4:30 pm", "5:00 pm", "6:15 pm"].map((t, i) => (
                <span
                  key={t}
                  className={i === 1 ? "rounded-md bg-[#1f7a5c] px-2 py-1 text-white" : "rounded-md border border-[#e3e8e4] px-2 py-1 text-[#14302b]"}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
      <p className="rdemo-size border-t border-[#e3e8e4] py-2 text-center text-xs font-medium text-[#14302b]" />
    </div>
  );
}

/**
 * Web page, "one site, every screen". Where scroll timelines are supported, on
 * a wide screen with motion allowed, a live mini page sits in a frame that
 * narrows from desktop to phone width as the section scrolls, reflowing as it
 * goes (globals.css, "Service pages"). Everyone else sees the static line-up of
 * the same page on three devices.
 */
export default function ResponsiveDemo({
  label,
  title,
  body,
  shot,
}: {
  label?: string;
  title: string;
  body: string;
  shot: ShotSpec;
}) {
  return (
    <Section tone="surface" aria-labelledby="screens-title" space="none" className="py-section">
      <div className="scroll-rise grid gap-4 lg:grid-cols-12 lg:items-end lg:gap-12">
        <div className="lg:col-span-7">
          {label && <p className="text-sm font-medium text-brand">{label}</p>}
          <Heading level={2} id="screens-title" className="mt-3 max-w-[20ch]">
            {title}
          </Heading>
        </div>
        <Text className="text-muted lg:col-span-5">{body}</Text>
      </div>

      <div className="rdemo-static mt-10 sm:mt-14">
        <Shot shot={shot} />
      </div>

      {/* Decorative: it shows what the paragraph above says. Tall track, sticky frame. */}
      <div aria-hidden className="rdemo-live rdemo-track relative mt-14 h-[200svh]">
        <div className="sticky top-[max(6rem,calc(50svh-17rem))] flex justify-center">
          <div className="rdemo-frame overflow-hidden rounded-surface border border-line bg-white shadow-shot">
            <div className="flex items-center gap-1.5 border-b border-line bg-white px-4 py-2.5">
              <span className="size-2.5 rounded-full bg-[#ff5f57]" />
              <span className="size-2.5 rounded-full bg-[#febc2e]" />
              <span className="size-2.5 rounded-full bg-[#28c840]" />
              <span className="ml-auto rounded-full bg-ink/85 px-2.5 py-0.5 text-xs font-medium text-white">Example</span>
            </div>
            <MiniPage />
          </div>
        </div>
      </div>
    </Section>
  );
}
