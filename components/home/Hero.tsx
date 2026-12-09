import { existsSync } from "node:fs";
import path from "node:path";
import type { CSSProperties } from "react";
import { Check } from "lucide-react";
import Button from "@/components/ui/Button";
import ProductShot from "@/components/ui/ProductShot";
import { Container } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Typography";
import { primaryCta } from "@/data/navigation";
import { MarkPaths } from "@/components/DocLinkMark";
import ScrollHeroProgress from "./ScrollHeroProgress";

// [TBC] These promises are unverified (see TODO.md). They stay until confirmed or struck.
const promises = ["Free 20-minute consultation", "Fixed-price quotes", "Local support in Colombo"];

// The scroll story ends on this screenshot. Until the file exists the hero ends on the
// video instead of showing a "Screenshot needed" placeholder to visitors.
const HERO_SHOT = "/screens/home-hero-erp.png";
const hasHeroShot = existsSync(path.join(process.cwd(), "public", HERO_SHOT));

const delay = (ms: number) => ({ "--enter-delay": `${ms}ms` }) as CSSProperties;

/*
  Scroll story (tablet and desktop, motion allowed). The hero pins while
  scrolling drives `--p` (0–1, from ScrollHeroProgress):

    p 0.00        headline on the left, DocLink logo (mark + wordmark) on the right
    p 0.03–0.22   headline, actions and promises lift away
    p 0.05–0.38   the mark glides to the centre of the screen
    p 0.36–0.60   a one-line tagline sits under it
    p 0.60–1.00   the camera pushes into the gear and the mark fades
    p 0.78–0.95   the real product shot settles in (only once the file exists)

  Every fade and move is in globals.css (.scroll-hero). Phones and reduced
  motion get the still layout.
*/
export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="scroll-hero relative bg-navy">
      <div className="scroll-hero-pin">
        <ScrollHeroProgress />

        {/* Decorative: the brand is already named in the nav */}
        <div aria-hidden className="scroll-hero-logo">
          {/* Vector, so the camera push into the gear stays sharp. Mark on top, wordmark under it. */}
          <svg viewBox="0 0 862 1000" className="text-white" focusable="false">
            <MarkPaths />
            <text
              x="431"
              y="965"
              textAnchor="middle"
              fill="currentColor"
              className="font-display"
              fontSize="140"
              fontWeight="600"
              letterSpacing="18"
            >
              DOCLINK
            </text>
          </svg>
        </div>

        <div className="scroll-hero-copy">
          <Container>
            <div className="flex min-w-0 flex-col md:max-w-[54%]">
              <Heading
                level={1}
                size="display"
                id="hero-title"
                onNavy
                className="enter min-w-0 max-w-full sm:max-w-[18ch]"
              >
                Run your business without <span className="block">the paper trail</span>
              </Heading>

              <p
                className="enter mt-6 min-w-0 w-full max-w-[52ch] break-words text-lg text-on-navy-muted sm:mt-8 sm:text-xl"
                style={{ ...delay(300), textWrap: "wrap" }}
              >
                ERP, POS and custom software for Sri Lankan businesses. First working version in 1 to 2 weeks.
              </p>

              <div
                className="enter mt-8 flex min-w-0 flex-col gap-6 sm:mt-10"
                style={delay(420)}
              >
                <div className="flex min-w-0 flex-wrap gap-3">
                  <Button href={primaryCta.href} variant="inverse" size="lg">
                    Book a free demo
                  </Button>
                  <Button href="/products" variant="inverseOutline" size="lg">
                    See what we build
                  </Button>
                </div>
                <ul className="flex min-w-0 flex-col gap-2 text-sm text-on-navy-muted sm:flex-row sm:flex-wrap sm:gap-x-5 sm:gap-y-2">
                  {promises.map((p) => (
                    <li key={p} className="flex items-center gap-1.5">
                      <Check aria-hidden className="size-4 text-white" strokeWidth={2} />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Container>
        </div>

        {/* Sits under the logo once it reaches the centre. Decorative, like the logo. */}
        <div aria-hidden className="scroll-hero-brand">
          <p className="text-sm tracking-wide text-on-navy-muted lg:text-base">
            One system for orders, stock, invoices and payroll
          </p>
        </div>

        {hasHeroShot && (
          <div className="scroll-hero-shot">
            <ProductShot src={HERO_SHOT} label="DocLink ERP, main dashboard" ratio="16 / 10" priority />
          </div>
        )}

        <div aria-hidden className="scroll-hero-hint">
          <span>Scroll</span>
          <span className="scroll-hero-hint-line" />
        </div>
      </div>
    </section>
  );
}
