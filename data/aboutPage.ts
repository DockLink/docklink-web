import { CalendarClock, Users, Wallet, type LucideIcon } from "lucide-react";
import type { Word } from "@/components/home/Statement";
import { strikeWords } from "@/components/home/Statement";

/** Why we exist, in the home statement's form: the old tools are struck through */
export const aboutProblem: Word[] = strikeWords("Payroll in a ~spreadsheet~. Stock in a ~ledger~. Approvals on ~WhatsApp~.");
export const aboutAnswer = "We build the one system that replaces them, and we stay to run it with you.";

/** Three commitments, each with what backs it up */
export const commitments: { icon: LucideIcon; title: string; sub: string; proof: string }[] = [
  {
    icon: CalendarClock,
    title: "Weeks, not quarters",
    sub: "A first working version early, so you're using it while we build the rest.",
    // Confirmed 4 Dec 2026 (services stats)
    proof: "First version in 2 to 6 weeks",
  },
  {
    icon: Users,
    title: "The same team after go-live",
    sub: "The people who built your system answer your support calls. No hand-off to a help desk.",
    proof: "One team, start to finish",
  },
  {
    icon: Wallet,
    title: "Priced for SMEs",
    sub: "Scope and pricing sized for a growing Sri Lankan business, not an enterprise budget.",
    // [TBC] LKR pricing (see TODO.md)
    proof: "Quoted in rupees",
  },
];
