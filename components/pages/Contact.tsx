import type { CSSProperties } from "react";
import { Clock, Mail, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import ContactForm from "@/components/contact/ContactForm";
import NextSteps from "@/components/contact/NextSteps";
import FAQ from "@/components/home/FAQ";
import Button from "@/components/ui/Button";
import NavyHeroBackdrop from "@/components/ui/NavyHeroBackdrop";
import { Container, Section } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Typography";
import { company } from "@/data/company";
import { contactFaq } from "@/data/contactPage";
import type { ContactContext } from "@/lib/contact";

const delay = (ms: number) => ({ "--enter-delay": `${ms}ms` }) as CSSProperties;

const address = `${company.address.street}, ${company.address.city}, ${company.address.country}`;

/** Ways to reach us without the form. WhatsApp only once a number is set in data/company.ts */
const channels = [
  { icon: Mail, label: "Email", value: company.email, href: `mailto:${company.email}` },
  { icon: Phone, label: "Phone", value: company.phone, href: company.phoneHref },
  ...(company.whatsapp
    ? [{ icon: MessageCircle, label: "WhatsApp", value: "Message us", href: `https://wa.me/${company.whatsapp}` }]
    : []),
];

/**
 * Contact: one clear way in, and it knows why you came. The hero's words follow the
 * link (?product=erp → "Book a DocLink ERP demo"); the form and "what happens next"
 * cards rise across the navy band's lower edge, the way product shots do.
 * Only the form is a client component.
 */
export default function Contact({ context }: { context: ContactContext }) {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section aria-labelledby="contact-title" className="relative isolate overflow-hidden">
        <NavyHeroBackdrop className="bottom-0" />
        <Container className="pb-36 pt-10 sm:pb-40 sm:pt-14 lg:pb-44 lg:pt-20">
          <p className="enter text-sm font-medium text-blue-300">Contact</p>
          <Heading level={1} size="1" id="contact-title" onNavy className="enter mt-6 max-w-[20ch]" style={delay(80)}>
            {context.headline}
          </Heading>
          <p className="enter mt-5 max-w-[52ch] text-lg text-on-navy-muted sm:text-xl" style={delay(220)}>
            {context.sub}
          </p>
          {/* For people who'd rather not fill in a form */}
          <ul className="enter mt-8 flex flex-wrap gap-2" style={delay(340)} aria-label="Other ways to reach us">
            {channels.map(({ icon: Icon, label, value, href }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white/10 px-4 text-sm font-medium text-white ring-1 ring-white/15 transition-colors duration-(--dur-fast) hover:bg-white/15 active:bg-white/15"
                >
                  <Icon aria-hidden className="size-4 text-blue-300" strokeWidth={1.75} />
                  <span className="sr-only">{label}: </span>
                  {value}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* ── Form and what happens next, across the band's edge ───────── */}
      <section aria-label="Send us a message" className="relative bg-white pb-section-sm">
        <Container className="-mt-24 sm:-mt-28 lg:-mt-32">
          <div className="grid items-start gap-6 lg:grid-cols-12 lg:gap-8">
            <div
              className="enter-shot relative rounded-surface border border-line bg-white p-6 shadow-float sm:p-10 lg:col-span-7"
              style={delay(440)}
            >
              <noscript>
                <p className="mb-6 rounded-control bg-surface px-4 py-3 text-sm text-ink-2">
                  This form needs JavaScript. Email us at <a href={`mailto:${company.email}`} className="font-medium text-brand underline">{company.email}</a> or call{" "}
                  <a href={company.phoneHref} className="font-medium text-brand underline">{company.phone}</a>.
                </p>
              </noscript>
              <ContactForm
                initialChoice={context.choice}
                from={context.from}
                submitLabel={context.submitLabel}
                email={company.email}
                phone={company.phone}
                phoneHref={company.phoneHref}
              />
            </div>

            <aside
              aria-labelledby="next-title"
              className="enter-shot rounded-surface border border-line bg-white p-6 shadow-pop sm:p-8 lg:col-span-5"
              style={delay(560)}
            >
              <h2 id="next-title" className="text-lg font-semibold text-ink">
                What happens next
              </h2>
              <NextSteps className="mt-6" />
              <dl className="mt-8 space-y-3 border-t border-line pt-6 text-sm">
                <div className="flex gap-3">
                  <Clock aria-hidden className="mt-0.5 size-4 shrink-0 text-subtle" strokeWidth={1.75} />
                  <dt className="sr-only">Office hours</dt>
                  {/* [TBC] hours (data/company.ts) */}
                  <dd className="text-muted">{company.hours}, Sri Lanka time</dd>
                </div>
                <div className="flex gap-3">
                  <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-subtle" strokeWidth={1.75} />
                  <dt className="sr-only">Office</dt>
                  <dd className="text-muted">{address}</dd>
                </div>
              </dl>
            </aside>
          </div>
        </Container>
      </section>

      {/* ── Visit us: a real address, no drawn map ───────────────────── */}
      <Section tone="white" space="compact" aria-labelledby="visit-title" className="border-t border-line">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="scroll-rise lg:col-span-5">
            <p className="text-sm font-medium text-brand">Visit us</p>
            <Heading level={2} size="3" id="visit-title" className="mt-3">
              Our office in {company.address.city}
            </Heading>
            <p className="mt-3 text-base text-muted">Coming over? Let us know first, so the right person is in.</p>
          </div>
          <div className="scroll-rise rounded-surface border border-line bg-surface p-6 sm:p-8 lg:col-span-7" style={{ "--rise-i": 1 } as CSSProperties}>
            <address className="not-italic">
              <p className="font-medium text-ink">{company.legalName}</p>
              <p className="mt-1 text-muted">{company.address.street}</p>
              <p className="text-muted">
                {company.address.city}, {company.address.country}
              </p>
            </address>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href={company.mapsUrl} variant="secondary" target="_blank" rel="noreferrer" iconStart={<MapPin aria-hidden className="size-4" strokeWidth={1.75} />}>
                Open in Google Maps
              </Button>
              <Button href={company.directionsUrl} variant="ghost" target="_blank" rel="noreferrer" iconStart={<Navigation aria-hidden className="size-4" strokeWidth={1.75} />}>
                Get directions
              </Button>
            </div>
          </div>
        </div>
      </Section>

      <FAQ
        items={contactFaq}
        title="Before you get in touch"
        intro="Still unsure? Email us and ask anything."
        cta={{ label: `Email ${company.email}`, href: `mailto:${company.email}` }}
      />
    </>
  );
}
