import type { CSSProperties } from "react";
import { Container } from "@/components/ui/Section";

// The problem, then the answer. Built from the brief: SMEs moving off paper, Excel and WhatsApp.
// `strike` marks the old tool in each problem sentence; `tail` is punctuation kept outside the strike.
export type Word = { word: string; strike?: true; tail?: string };

/** "Quotes in ~Word~." → words, with ~marked~ words struck and trailing punctuation kept outside the strike */
export function strikeWords(text: string): Word[] {
  return text.split(" ").map((token) => {
    const m = token.match(/^~(.+)~([^\w]*)$/);
    return m ? { word: m[1], strike: true, tail: m[2] || undefined } : { word: token };
  });
}

const homeProblem: Word[] = [
  { word: "Orders" },
  { word: "on" },
  { word: "paper", strike: true, tail: "." },
  { word: "Stock" },
  { word: "in" },
  { word: "Excel", strike: true, tail: "." },
  { word: "Approvals" },
  { word: "on" },
  { word: "WhatsApp", strike: true, tail: "." },
];

const HOME_ANSWER = "DocLink brings the whole business into one system your team can work from.";

/*
  The beat, as % of the section's journey through the screen (view timeline "cover"):
    14–34   the problem fills in word by word
    35–42   its three tools are struck through, left to right
    43–62   the answer fills in
  Each word gets its own start/end (--a / --b) so the timing lives here, in one place.
*/
const PROBLEM = [14, 34];
const STRIKES = [35, 42];
const ANSWER = [43, 62];
const WORD_SPAN = 4; // each word takes 4% of the journey to fill, overlapping the next

function rangeFor(i: number, n: number, [from, to]: number[]) {
  const a = from + (i / n) * (to - from - WORD_SPAN);
  return { "--a": a.toFixed(2), "--b": (a + WORD_SPAN).toFixed(2) } as CSSProperties;
}

/**
 * One statement that plays out as it scrolls through the screen (after
 * codemagic.global's heading reveal): the problem fills in, its old tools are
 * crossed out with a hand-drawn line, then the answer fills in.
 *
 * Resting state (no scroll-timeline support, or reduced motion): every word is
 * plain ink and the strikes are drawn, so it reads normally and keeps its meaning.
 * Styles: globals.css, "Statement".
 */
export default function Statement({
  problem = homeProblem,
  answer: answerText = HOME_ANSWER,
  label = "Why DocLink",
}: {
  /** The problem sentence(s), word by word; `strike` marks each old tool */
  problem?: Word[];
  /** The answer, as plain text */
  answer?: string;
  label?: string;
} = {}) {
  const answer: Word[] = answerText.split(" ").map((word) => ({ word }));
  const strikeCount = Math.max(1, problem.filter((w) => w.strike).length);
  const strikeStep = (STRIKES[1] - STRIKES[0]) / strikeCount;
  let strikeIndex = 0;
  const all = [...problem, ...answer];

  return (
    <section aria-label={label} className="statement relative overflow-hidden bg-white pb-section-sm pt-section">
      {/* The spreadsheet the sentence is about, faint and fading out at the edges */}
      <div
        aria-hidden
        className="bg-grid-ledger pointer-events-none absolute inset-0 text-ink opacity-[0.045] [mask-image:radial-gradient(60%_70%_at_30%_50%,black,transparent)]"
      />
      <Container className="relative">
        <h2 className="max-w-[26ch] text-3xl font-semibold sm:text-4xl lg:text-5xl">
          {all.map((w, i) => {
            const inProblem = i < problem.length;
            const style = inProblem
              ? rangeFor(i, problem.length, PROBLEM)
              : rangeFor(i - problem.length, answer.length, ANSWER);
            const space = i < all.length - 1 ? " " : "";

            if (!w.strike) {
              return (
                <span key={i} className="statement-word" style={style}>
                  {w.word}
                  {space}
                </span>
              );
            }

            const sa = STRIKES[0] + strikeIndex * strikeStep;
            strikeIndex += 1;
            const strikeStyle = { "--sa": sa.toFixed(2), "--sb": (sa + strikeStep).toFixed(2) } as CSSProperties;
            return (
              <span key={i} className="statement-word" style={style}>
                <span className="statement-strike" style={strikeStyle}>
                  {w.word}
                </span>
                {w.tail}
                {space}
              </span>
            );
          })}
        </h2>
      </Container>
    </section>
  );
}
