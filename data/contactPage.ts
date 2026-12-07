import type { FaqItem } from "@/components/home/FAQ";
import { company } from "@/data/company";

/** What happens after the form, shown beside it and again once it's sent. [TBC] All three promises (see TODO.md) */
export const nextSteps = [
  { title: "We reply", sub: `A real person from the team, ${company.responseTime}.` },
  { title: "A short call", sub: "About 20 minutes on how you work today. Free, and no obligation." },
  { title: "A written plan", sub: "What we'd build or set up, how long it takes, and a fixed price." },
];

// [TBC] Every answer is unverified (see TODO.md)
export const contactFaq: FaqItem[] = [
  {
    q: "Is the first call free?",
    a: "Yes. The first call is free and there's no obligation. It's how we work out whether we're the right fit.",
  },
  {
    q: "Do I need to know exactly what I want?",
    a: "No. Most people come to us with a problem, not a spec. Tell us how you work today and we'll suggest what would help.",
  },
  {
    q: "Can you take over a system someone else built?",
    a: "Often, yes. We look at the code and the hosting first and tell you honestly whether to keep it, fix it or replace it.",
  },
  {
    q: "Do you work with businesses outside Colombo?",
    a: "Yes. Most of the work happens remotely, and we visit when setup or training needs it.",
  },
  {
    q: "Will you sign an NDA?",
    a: "Yes. Send it over before the call if you'd like to share anything sensitive.",
  },
];
