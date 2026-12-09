// Questions shown in the home FAQ. Plain data, so server code can read it too
// (the FAQPage schema on Home); components/home/FAQ.tsx is a client component.

export type FaqItem = { q: string; a: string };

// Confirmed by Thari, 8 Dec 2026: 60-day fix period, delivered in Sri Lanka and Australia.
export const homeFaqs: FaqItem[] = [
  {
    q: "How long does it take?",
    a: "Most clients see a first working version in about a week, sometimes up to two or three for bigger scopes. You try it, tell us what to change, and we keep improving it together. A full system like an ERP grows in stages from there.",
  },
  {
    q: "Is it a fixed price?",
    a: "For well-scoped work, yes: you get the scope, the price and the timeline in writing before we start. For something that keeps growing, we agree a fixed price for the implementation, then a simple monthly plan for ongoing development.",
  },
  {
    q: "Can you connect to the tools we already use?",
    a: "Yes. Accounting software, payment gateways, WhatsApp Business, Google Workspace and most systems with an API. If something cannot be connected, we say so on the first call.",
  },
  {
    q: "What if we need changes halfway?",
    a: "Just tell us. You see working software every week, so changes come early and small ones fold into the build.",
  },
  {
    q: "What happens after launch?",
    a: "Every project includes 60 days of free bug fixes on the delivered scope. New features and changes are quoted separately. After that, most clients choose a monthly support plan.",
  },
  {
    q: "Do you work outside Sri Lanka?",
    a: "Yes. We have delivered projects in Sri Lanka and Australia.",
  },
];
