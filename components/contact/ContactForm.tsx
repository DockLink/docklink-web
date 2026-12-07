"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, CodeXml, LayoutGrid } from "lucide-react";
import Button from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/Field";
import { cn } from "@/components/ui/cn";
import {
  CHOICE_LABELS,
  MESSAGE_MAX,
  START_OPTIONS,
  TODAY_OPTIONS,
  needFor,
  type Choice,
} from "@/lib/contact";
import NextSteps from "./NextSteps";

type Props = {
  /** Set when the link already said what they want: step 1 is skipped */
  initialChoice: Choice | null;
  from: string;
  submitLabel: string;
  email: string;
  phone: string;
  phoneHref: string;
};

const GROUPS: { title: string; icon: typeof LayoutGrid; choices: Choice[] }[] = [
  { title: "One of our products", icon: LayoutGrid, choices: ["erp", "pos", "doctor", "unsure-product"] },
  { title: "Something built for you", icon: CodeXml, choices: ["software", "web", "mobile", "unsure-custom"] },
];

/** Where to go next once it's sent, matched to what they asked about */
const AFTER: Partial<Record<Choice, { label: string; href: string }>> = {
  erp: { label: "See DocLink ERP", href: "/products/erp" },
  pos: { label: "See DocLink POS", href: "/products/pos" },
  doctor: { label: "See the Doctor App", href: "/products/doctor" },
  "unsure-product": { label: "Compare our products", href: "/products" },
  software: { label: "How we build custom software", href: "/services/software" },
  web: { label: "How we build websites", href: "/services/web" },
  mobile: { label: "How we build mobile apps", href: "/services/mobile" },
  "unsure-custom": { label: "What we build", href: "/services" },
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Errors = Partial<Record<"start" | "email" | "phone", string>>;

/** A row of radio chips: real radios, so arrow keys and screen readers work as expected */
function ChipGroup({
  name,
  legend,
  optional,
  options,
  value,
  onChange,
  error,
}: {
  name: string;
  legend: string;
  optional?: boolean;
  options: readonly string[];
  value: string;
  onChange: (v: string) => void;
  error?: string;
}) {
  return (
    <fieldset aria-describedby={error ? `${name}-error` : undefined}>
      <legend className="text-sm font-medium text-ink">
        {legend}
        {optional && <span className="font-normal text-muted"> (optional)</span>}
      </legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((opt) => (
          <label
            key={opt}
            className={cn(
              "inline-flex min-h-11 cursor-pointer items-center rounded-full border px-4 text-sm font-medium select-none",
              "transition-[background-color,border-color,color] duration-(--dur-fast) ease-standard",
              "has-focus-visible:ring-[3px] has-focus-visible:ring-brand/25",
              value === opt
                ? "border-brand bg-brand text-white"
                : "border-line-strong bg-white text-ink-2 hover:border-ink/30 active:border-ink/30",
            )}
          >
            <input
              type="radio"
              name={name}
              value={opt}
              checked={value === opt}
              onChange={() => onChange(opt)}
              className="sr-only"
            />
            {opt}
          </label>
        ))}
      </div>
      {error && (
        <p id={`${name}-error`} className="mt-2 text-sm text-danger">
          {error}
        </p>
      )}
    </fieldset>
  );
}

function StepHeading({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 id={id} tabIndex={-1} className="font-display text-2xl font-semibold text-ink outline-none sm:text-[1.75rem]">
      {children}
    </h2>
  );
}

/**
 * The enquiry form: what you need → about your business → who you are.
 * When the link already said what they want (?product=erp), step 1 is skipped and
 * a "change" link brings it back. On each step change, focus moves to the new
 * heading and the step count is announced. Sent: the form gives way to what happens next.
 */
export default function ContactForm({ initialChoice, from, submitLabel, email: ourEmail, phone: ourPhone, phoneHref }: Props) {
  const [choice, setChoice] = useState<Choice | null>(initialChoice);
  const [step, setStep] = useState(initialChoice ? 2 : 1);
  const [start, setStart] = useState("");
  const [today, setToday] = useState("");
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "failed" | "sent">("idle");

  const skippedFirst = initialChoice !== null && choice === initialChoice;
  const total = skippedFirst ? 2 : 3;
  const shownStep = skippedFirst ? step - 1 : step;

  // Move focus to the new step's heading when the step changes (not on first load)
  const view = status === "sent" ? "sent" : `step-${step}`;
  const lastView = useRef(view);
  useEffect(() => {
    if (lastView.current === view) return;
    lastView.current = view;
    document.getElementById(view === "sent" ? "contact-sent" : `contact-${view}`)?.focus();
  }, [view]);

  const pick = (c: Choice) => {
    setChoice(c);
    setStep(2);
  };

  const toDetails = () => {
    if (!start) {
      setErrors({ start: "Pick one, so we know how soon to plan for." });
      return;
    }
    setErrors({});
    setStep(3);
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!choice || status === "sending") return;
    const next: Errors = {};
    if (!EMAIL_RE.test(email.trim())) next.email = "Enter an email address like you@company.com.";
    if (phone.trim() && phone.replace(/[^\d]/g, "").length < 9) next.phone = "Check the number, or leave it empty.";
    setErrors(next);
    if (Object.keys(next).length) {
      document.getElementById(next.email ? "contact-email" : "contact-phone")?.focus();
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          need: needFor(choice),
          choice,
          start,
          today,
          message: message.trim(),
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          company: company.trim(),
          from,
          website,
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  if (status === "sent") {
    const after = choice ? AFTER[choice] : undefined;
    return (
      <div className="enter" role="status">
        <h2 id="contact-sent" tabIndex={-1} className="font-display text-2xl font-semibold text-ink outline-none sm:text-[1.75rem]">
          Thanks{name.trim() ? `, ${name.trim().split(/\s+/)[0]}` : ""}. We&apos;ve got it.
        </h2>
        <p className="mt-3 text-base text-muted">
          We&apos;ll reply to <span className="font-medium text-ink">{email.trim()}</span>. Here&apos;s what happens next.
        </p>
        <NextSteps done={1} className="mt-8" />
        <div className="mt-10 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:flex-wrap">
          {after && (
            <Button href={after.href} variant="secondary" iconEnd={<ArrowRight aria-hidden className="size-4" strokeWidth={1.75} />}>
              {after.label}
            </Button>
          )}
          <Button href="/case-studies" variant="ghost">
            Read our case studies
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Progress: a thin bar and the step count, announced on change */}
      <div className="flex items-center justify-between gap-4">
        {step > 1 && !(skippedFirst && step === 2) ? (
          <button
            type="button"
            onClick={() => setStep((s) => s - 1)}
            className="-ml-2 inline-flex min-h-11 items-center gap-1 rounded-control px-2 text-sm font-medium text-muted transition-colors duration-(--dur-fast) hover:text-ink active:text-ink"
          >
            <ChevronLeft aria-hidden className="size-4" strokeWidth={1.75} />
            Back
          </button>
        ) : (
          <span />
        )}
        <p aria-live="polite" className="text-sm tabular-nums text-subtle">
          Step {shownStep} of {total}
        </p>
      </div>
      <div aria-hidden className="mt-3 h-1 overflow-hidden rounded-full bg-surface">
        <div
          className="h-full rounded-full bg-gradient-brand transition-[width] duration-(--dur-slow) ease-standard"
          style={{ width: `${(shownStep / total) * 100}%` }}
        />
      </div>

      <div className="mt-8">
        {step === 1 && (
          <div key="s1" className="enter">
            <StepHeading id="contact-step-1">What can we help with?</StepHeading>
            <p className="mt-2 text-base text-muted">Pick the closest. You can tell us more in a moment.</p>
            <div className="mt-8 grid gap-8 sm:grid-cols-2 sm:gap-6">
              {GROUPS.map(({ title, icon: Icon, choices }) => (
                <div key={title} role="group" aria-labelledby={`group-${title}`}>
                  <p id={`group-${title}`} className="flex items-center gap-2 text-sm font-medium text-ink">
                    <Icon aria-hidden className="size-4 text-brand" strokeWidth={1.75} />
                    {title}
                  </p>
                  <ul className="mt-3 space-y-2">
                    {choices.map((c) => (
                      <li key={c}>
                        <button
                          type="button"
                          onClick={() => pick(c)}
                          className={cn(
                            "group flex min-h-12 w-full items-center justify-between gap-3 rounded-control border px-4 text-left text-base",
                            "transition-[background-color,border-color,color] duration-(--dur-fast) ease-standard",
                            choice === c
                              ? "border-brand bg-brand-soft text-brand-ink"
                              : "border-line-strong bg-white text-ink hover:border-brand/50 hover:bg-brand-soft/50 active:border-brand/50 active:bg-brand-soft/50",
                            c.startsWith("unsure") && "text-muted",
                          )}
                        >
                          {CHOICE_LABELS[c]}
                          <ChevronRight
                            aria-hidden
                            className="size-4 shrink-0 text-subtle transition-[color,transform] duration-(--dur-base) ease-standard group-hover:translate-x-0.5 group-hover:text-brand"
                            strokeWidth={1.75}
                          />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {step === 2 && choice && (
          <div key="s2" className="enter">
            {skippedFirst && (
              <p className="mb-5 flex flex-wrap items-center gap-x-2 text-sm text-muted">
                <span>
                  About: <span className="font-medium text-ink">{CHOICE_LABELS[choice]}</span>
                </span>
                <span aria-hidden>·</span>
                <button
                  type="button"
                  onClick={() => {
                    setChoice(null);
                    setStep(1);
                  }}
                  className="min-h-11 font-medium text-brand underline-offset-4 hover:underline active:underline"
                >
                  Change
                </button>
              </p>
            )}
            <StepHeading id="contact-step-2">About your business</StepHeading>
            <p className="mt-2 text-base text-muted">So the call is about you, not a generic pitch.</p>
            <div className="mt-8 space-y-7">
              <ChipGroup
                name="start"
                legend="When would you like to start?"
                options={START_OPTIONS}
                value={start}
                onChange={(v) => {
                  setStart(v);
                  setErrors({});
                }}
                error={errors.start}
              />
              <ChipGroup name="today" legend="What do you use today?" optional options={TODAY_OPTIONS} value={today} onChange={setToday} />
              <Textarea
                id="contact-message"
                label="Anything we should know?"
                optional
                rows={4}
                maxLength={MESSAGE_MAX}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="For example: 40 staff, two branches, payroll takes three days every month."
                hint={message.length > MESSAGE_MAX - 200 ? `${MESSAGE_MAX - message.length} characters left` : undefined}
              />
            </div>
            <Button
              onClick={toDetails}
              size="lg"
              className="mt-8 w-full sm:w-auto"
              iconEnd={<ArrowRight aria-hidden className="size-4" strokeWidth={1.75} />}
            >
              Continue
            </Button>
          </div>
        )}

        {step === 3 && choice && (
          <form key="s3" className="enter" onSubmit={submit} noValidate>
            <StepHeading id="contact-step-3">Who are we talking to?</StepHeading>
            <p className="mt-2 text-base text-muted">We&apos;ll only use this to reply to you.</p>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <Input id="contact-name" label="Name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
              <Input
                id="contact-company"
                label="Company"
                optional
                autoComplete="organization"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
              />
              <Input
                id="contact-email"
                label="Work email"
                type="email"
                required
                autoComplete="email"
                inputMode="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={errors.email}
              />
              <Input
                id="contact-phone"
                label="Phone"
                optional
                type="tel"
                autoComplete="tel"
                inputMode="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                hint="If you'd rather we call."
                error={errors.phone}
              />
            </div>

            {/* Honeypot: hidden from people, catches bots */}
            <div aria-hidden className="absolute -left-[9999px] size-px overflow-hidden">
              <label htmlFor="contact-website">Website</label>
              <input id="contact-website" type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
            </div>

            {status === "failed" && (
              <div role="alert" className="mt-6 rounded-control border border-danger/20 bg-danger/5 px-4 py-3 text-sm text-ink-2">
                We couldn&apos;t send that just now. Please email{" "}
                <a href={`mailto:${ourEmail}`} className="font-medium text-brand underline underline-offset-4">
                  {ourEmail}
                </a>{" "}
                or call{" "}
                <a href={phoneHref} className="font-medium text-brand underline underline-offset-4">
                  {ourPhone}
                </a>
                .
              </div>
            )}

            <Button
              type="submit"
              size="lg"
              disabled={status === "sending"}
              className="mt-8 w-full sm:w-auto"
              iconEnd={status === "sending" ? undefined : <ArrowRight aria-hidden className="size-4" strokeWidth={1.75} />}
            >
              {status === "sending" ? "Sending…" : submitLabel}
            </Button>
            <p className="mt-4 text-sm text-muted">
              Prefer email? Write to{" "}
              <a href={`mailto:${ourEmail}`} className="font-medium text-ink underline-offset-4 hover:underline">
                {ourEmail}
              </a>
              .
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
