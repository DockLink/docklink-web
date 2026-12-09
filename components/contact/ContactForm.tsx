"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";
import { Input, Select, Textarea } from "@/components/ui/Field";
import {
  CHOICE_LABELS,
  MESSAGE_MAX,
  needFor,
  type Choice,
} from "@/lib/contact";
import NextSteps from "./NextSteps";

type Props = {
  /** Set when the link already said what they want (?product=erp): pre-fills the topic */
  initialChoice: Choice | null;
  from: string;
  submitLabel: string;
  email: string;
  phone: string;
  phoneHref: string;
};

const GROUPS: { title: string; choices: Choice[] }[] = [
  {
    title: "One of our products",
    choices: ["erp", "pos", "doctor", "unsure-product"],
  },
  {
    title: "Something built for you",
    choices: ["software", "web", "mobile", "unsure-custom"],
  },
];

/** Where to go next once it's sent, matched to what they asked about */
const AFTER: Partial<Record<Choice, { label: string; href: string }>> = {
  erp: { label: "See DocLink ERP", href: "/products/erp" },
  pos: { label: "See DocLink POS", href: "/products/pos" },
  doctor: { label: "See the Doctor App", href: "/products/doctor" },
  "unsure-product": { label: "Compare our products", href: "/products" },
  software: {
    label: "How we build custom software",
    href: "/services/software",
  },
  web: { label: "How we build websites", href: "/services/web" },
  mobile: { label: "How we build mobile apps", href: "/services/mobile" },
  "unsure-custom": { label: "What we build", href: "/services" },
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Errors = Partial<Record<"email" | "phone", string>>;

/**
 * The enquiry form: one short screen. The topic is a dropdown, pre-filled when the
 * link already said what they want, and defaults to "not sure yet" so it never blocks.
 * Sent: the form gives way to what happens next.
 */
export default function ContactForm({
  initialChoice,
  from,
  submitLabel,
  email: ourEmail,
  phone: ourPhone,
  phoneHref,
}: Props) {
  const [choice, setChoice] = useState<Choice>(
    initialChoice ?? "unsure-custom",
  );
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "failed" | "sent">(
    "idle",
  );

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    const next: Errors = {};
    if (!EMAIL_RE.test(email.trim()))
      next.email = "Enter an email address like you@company.com.";
    if (phone.trim() && phone.replace(/[^\d]/g, "").length < 9)
      next.phone = "Check the number, or leave it empty.";
    setErrors(next);
    if (Object.keys(next).length) {
      document
        .getElementById(next.email ? "contact-email" : "contact-phone")
        ?.focus();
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
      // Focus the thank-you heading once it renders
      requestAnimationFrame(() =>
        document.getElementById("contact-sent")?.focus(),
      );
    } catch {
      setStatus("failed");
    }
  };

  if (status === "sent") {
    const after = choice ? AFTER[choice] : undefined;
    return (
      <div className="enter" role="status">
        <h2
          id="contact-sent"
          tabIndex={-1}
          className="font-display text-2xl font-semibold text-ink outline-none sm:text-[1.75rem]"
        >
          Thanks{name.trim() ? `, ${name.trim().split(/\s+/)[0]}` : ""}.
          We&apos;ve got it.
        </h2>
        <p className="mt-3 text-base text-muted">
          We&apos;ll reply to{" "}
          <span className="font-medium text-ink">{email.trim()}</span>.
          Here&apos;s what happens next.
        </p>
        <NextSteps done={1} className="mt-8" />
        <div className="mt-10 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:flex-wrap">
          {after && (
            <Button
              href={after.href}
              variant="secondary"
              iconEnd={
                <ArrowRight aria-hidden className="size-4" strokeWidth={1.75} />
              }
            >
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
    <form onSubmit={submit} noValidate>
      <h2 className="font-display text-2xl font-semibold text-ink sm:text-[1.75rem]">
        Tell us what you need
      </h2>
      <p className="mt-2 text-base text-muted">
        Takes a minute. We&apos;ll only use your details to reply.
      </p>
      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Select
            id="contact-topic"
            label="What's it about?"
            value={choice}
            onChange={(e) => setChoice(e.target.value as Choice)}
          >
            {GROUPS.map((g) => (
              <optgroup key={g.title} label={g.title}>
                {g.choices.map((c) => (
                  <option key={c} value={c}>
                    {CHOICE_LABELS[c]}
                  </option>
                ))}
              </optgroup>
            ))}
          </Select>
        </div>
        <Input
          id="contact-name"
          label="Name"
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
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
          label="Email"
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
        <div className="sm:col-span-2">
          <Textarea
            id="contact-message"
            label="How do you work today?"
            optional
            rows={4}
            maxLength={MESSAGE_MAX}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="For example: 40 staff, two branches, payroll takes three days every month."
            hint={
              message.length > MESSAGE_MAX - 200
                ? `${MESSAGE_MAX - message.length} characters left`
                : undefined
            }
          />
        </div>
      </div>

      {/* Honeypot: hidden from people, catches bots */}
      <div
        aria-hidden
        className="absolute -left-[9999px] size-px overflow-hidden"
      >
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {status === "failed" && (
        <div
          role="alert"
          className="mt-6 rounded-control border border-danger/20 bg-danger/5 px-4 py-3 text-sm text-ink-2"
        >
          We couldn&apos;t send that just now. Please email{" "}
          <a
            href={`mailto:${ourEmail}`}
            className="font-medium text-brand underline underline-offset-4"
          >
            {ourEmail}
          </a>{" "}
          or call{" "}
          <a
            href={phoneHref}
            className="font-medium text-brand underline underline-offset-4"
          >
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
        iconEnd={
          status === "sending" ? undefined : (
            <ArrowRight aria-hidden className="size-4" strokeWidth={1.75} />
          )
        }
      >
        {status === "sending" ? "Sending…" : submitLabel}
      </Button>
      <p className="mt-4 text-sm text-muted">
        Prefer email? Write to{" "}
        <a
          href={`mailto:${ourEmail}`}
          className="font-medium text-ink underline-offset-4 hover:underline"
        >
          {ourEmail}
        </a>
        .
      </p>
    </form>
  );
}
