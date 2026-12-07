import Contact from "@/components/pages/Contact";
import { contactFaq } from "@/data/contactPage";
import { contactContext } from "@/lib/contact";
import { ContactJsonLd, pageMetadata } from "@/lib/seo/pages";

// Every variant (?product=erp, ?service=web) shares the plain /contact canonical
export const metadata = pageMetadata({
  title: "Contact DocLink Technologies: book a demo or get a quote",
  description:
    "Book a demo of DocLink ERP, POS or the Doctor App, or get a quote for custom software. Tell us how you work today and we'll take it from there.",
  path: "/contact",
});

export default async function Page({ searchParams }: PageProps<"/contact">) {
  const context = contactContext(await searchParams);
  return (
    <>
      <ContactJsonLd faq={contactFaq} />
      <Contact context={context} />
    </>
  );
}
