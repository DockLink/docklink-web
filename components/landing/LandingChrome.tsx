import { MessageCircle, Phone } from "lucide-react";
import Logo from "@/components/Logo";
import { Container } from "@/components/ui/Section";
import { company } from "@/data/company";

/**
 * Header and footer for the ad landing pages (/demo, /lp/*): the logo, the phone
 * number (and WhatsApp once a number is set), and nothing else to click away to.
 * The logo is not a link, on purpose: the page has one job.
 */
export function LandingHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Logo height={32} />
        <ul className="flex items-center gap-2" aria-label="Talk to us">
          {company.whatsapp && (
            <li>
              <a
                href={`https://wa.me/${company.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-sm font-medium text-ink ring-1 ring-line transition-colors duration-(--dur-fast) hover:bg-surface active:bg-surface"
              >
                <MessageCircle aria-hidden className="size-4 text-brand" strokeWidth={1.75} />
                <span className="hidden sm:inline">WhatsApp</span>
                <span className="sr-only sm:hidden">WhatsApp</span>
              </a>
            </li>
          )}
          <li>
            <a
              href={company.phoneHref}
              className="inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-sm font-medium text-ink ring-1 ring-line transition-colors duration-(--dur-fast) hover:bg-surface active:bg-surface"
            >
              <Phone aria-hidden className="size-4 text-brand" strokeWidth={1.75} />
              <span className="sr-only">Call </span>
              {company.phone}
            </a>
          </li>
        </ul>
      </Container>
    </header>
  );
}

export function LandingFooter() {
  return (
    <footer className="border-t border-line">
      <Container className="flex flex-col gap-2 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {company.legalName}
        </p>
        <p>
          Call{" "}
          <a href={company.phoneHref} className="font-medium text-ink underline-offset-4 hover:underline">
            {company.phone}
          </a>{" "}
          or email{" "}
          <a href={`mailto:${company.email}`} className="font-medium text-ink underline-offset-4 hover:underline">
            {company.email}
          </a>
        </p>
      </Container>
    </footer>
  );
}
