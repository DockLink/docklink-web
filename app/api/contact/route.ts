// Receives enquiries from the contact page.
// Set CONTACT_WEBHOOK_URL (e.g. a Zapier, Make, Formspree or Slack webhook) to
// receive each lead. Without it, the endpoint returns 503 and the form shows
// visitors a direct email link instead of pretending the message was sent.

import {
  CHOICE_LABELS,
  MESSAGE_MAX,
  START_OPTIONS,
  TODAY_OPTIONS,
  cleanFrom,
  isChoice,
  needFor,
} from "@/lib/contact";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value: unknown, max = 200) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function oneOf<T extends string>(value: unknown, options: readonly T[]): T | "" {
  return typeof value === "string" && (options as readonly string[]).includes(value) ? (value as T) : "";
}

// A simple per-IP limit: 5 enquiries per 10 minutes. In memory, so it resets on
// deploy and is per server instance; the honeypot still catches most bots.
const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 5;
const hits = new Map<string, number[]>();

function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) {
    for (const [key, times] of hits) if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(key);
  }
  return recent.length > LIMIT;
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }

  // Honeypot: real visitors never fill this hidden field
  if (clean(body.website)) {
    return Response.json({ ok: true });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) {
    return Response.json({ error: "Too many messages. Please try again in a few minutes." }, { status: 429 });
  }

  if (!isChoice(body.choice)) {
    return Response.json({ error: "Please choose what you need." }, { status: 400 });
  }
  const choice = body.choice;

  const lead = {
    need: needFor(choice),
    choice,
    interest: CHOICE_LABELS[choice],
    start: oneOf(body.start, START_OPTIONS),
    today: oneOf(body.today, TODAY_OPTIONS),
    message: clean(body.message, MESSAGE_MAX),
    name: clean(body.name),
    email: clean(body.email),
    phone: clean(body.phone, 40),
    company: clean(body.company),
    from: cleanFrom(body.from),
    submittedAt: new Date().toISOString(),
  };

  if (!EMAIL_RE.test(lead.email)) {
    return Response.json({ error: "Please provide a valid email address." }, { status: 400 });
  }

  const webhook = process.env.CONTACT_WEBHOOK_URL;
  if (!webhook) {
    console.error("[contact] CONTACT_WEBHOOK_URL is not set, lead not delivered:", lead.email);
    return Response.json({ error: "Form delivery is not configured." }, { status: 503 });
  }

  // Readable summary for chat-style webhooks (Slack, Teams, Discord)
  const who = [lead.name || lead.email, lead.company && `(${lead.company})`].filter(Boolean).join(" ");
  const text = [
    `New enquiry: ${lead.interest}, from ${who}`,
    lead.today && `Uses today: ${lead.today}`,
    lead.start && `Wants to start: ${lead.start}`,
    `Email: ${lead.email}`,
    lead.phone && `Phone: ${lead.phone}`,
    lead.from && `Came from: ${lead.from}`,
    lead.message && `Message: ${lead.message}`,
  ]
    .filter(Boolean)
    .join("\n");

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...lead, text }),
    });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
  } catch (err) {
    console.error("[contact] Failed to deliver lead:", err);
    return Response.json({ error: "Could not send your message." }, { status: 502 });
  }

  return Response.json({ ok: true });
}
