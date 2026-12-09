import ContactForm from "@/components/contact/ContactForm";
import { company } from "@/data/company";
import type { Choice } from "@/lib/contact";

/** The enquiry form in a card, with the no-JavaScript fallback. Shared by /demo and the /lp pages. */
export default function DemoFormCard({ choice, from }: { choice: Choice | null; from: string }) {
  return (
    <div className="rounded-surface border border-line bg-white p-6 shadow-float sm:p-10">
      <noscript>
        <p className="mb-6 rounded-control bg-surface px-4 py-3 text-sm text-ink-2">
          This form needs JavaScript. Email us at{" "}
          <a href={`mailto:${company.email}`} className="font-medium text-brand underline">
            {company.email}
          </a>{" "}
          or call{" "}
          <a href={company.phoneHref} className="font-medium text-brand underline">
            {company.phone}
          </a>
          .
        </p>
      </noscript>
      <ContactForm
        initialChoice={choice ?? "unsure-product"}
        from={from}
        submitLabel="Book my demo"
        email={company.email}
        phone={company.phone}
        phoneHref={company.phoneHref}
      />
    </div>
  );
}
