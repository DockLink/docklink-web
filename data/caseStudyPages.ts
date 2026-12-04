import type { FaqItem } from "@/components/home/FAQ";

/**
 * Content for the case-study pages that isn't per-study (per-study text and facts live
 * in the CMS). See CASE-STUDIES-PLAN.md.
 */

/** The filter appears once there are this many published studies (decision, 4 Dec 2026) */
export const FILTER_MIN_STUDIES = 6;

/** "Not your industry?" band on the listing: two ways on for visitors who don't see themselves */
export const notYourIndustry = {
  title: "Don't see a business like yours?",
  body: "These are four of the businesses we work with. If yours works differently, start from what you need.",
  routes: [
    {
      href: "/products",
      title: "See which product fits",
      body: "Ready-made ERP, POS and a doctor's app, set up for how a Sri Lankan business works.",
    },
    {
      href: "/services",
      title: "Tell us what you need built",
      body: "When no product fits, we design and build the system around your process.",
    },
  ],
};

// [TBC] Answers are drafted from the case-study stories and need confirming (see TODO.md)
export const listingFaq: FaqItem[] = [
  {
    q: "Can I speak to one of these clients?",
    a: "Where the client has agreed to it, yes. Ask on your first call and we'll put you in touch with a business close to yours.",
  },
  {
    q: "How long did these projects take?",
    a: "From three weeks for Street82's POS across three branches to four months for GRID's six-module system. Each story has its own timeline. Most projects go live in stages, so you see results before the whole build is done.",
  },
  {
    q: "Did they have to re-enter their old data?",
    a: "No. We moved the existing records across for them: staff records, pay grades and tax tables for Emaar, and all 1,248 products for Street82, straight from their spreadsheets.",
  },
  {
    q: "What happens after go-live?",
    a: "We stay on. Emaar and A-Design both came back for a second phase, and A-Design is on a monthly retainer that adds new features as the studio grows.",
  },
  {
    q: "Do you work outside Colombo?",
    a: "Yes. Street82's branches are in Colombo, Kandy and Galle, and our team installed the hardware and trained the staff at each one.",
  },
];

export const listingClosing = {
  headline: "Want results like these?",
  sub: "Tell us what you run on today. One short call is enough to know whether we can help.",
};

/** "4 businesses", with small counts as words */
export function businessCount(n: number) {
  const words = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"];
  const count = n < words.length ? words[n] : String(n);
  return `${count[0].toUpperCase()}${count.slice(1)} ${n === 1 ? "business" : "businesses"}`;
}
