import Contact from "@/components/pages/Contact";
import { contactFaq } from "@/data/contactPage";
import { contactContext } from "@/lib/contact";
import { pageSeo } from "@/data/seo";
import { ContactJsonLd, seoMetadata } from "@/lib/seo/pages";

// Every variant (?product=erp, ?service=web) shares the plain /contact canonical
export const metadata = seoMetadata({ ...pageSeo.contact, path: "/contact" });

export default async function Page({ searchParams }: PageProps<"/contact">) {
  const context = contactContext(await searchParams);
  return (
    <>
      <ContactJsonLd faq={contactFaq} />
      <Contact context={context} />
    </>
  );
}
