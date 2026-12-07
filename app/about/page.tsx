import About from "@/components/pages/About";
import { AboutJsonLd, pageMetadata } from "@/lib/seo/pages";

export const metadata = pageMetadata({
  title: "About DocLink Technologies: business software built in Colombo since 2019",
  description:
    "DocLink Technologies builds ERP, POS and custom software for Sri Lankan SMEs. Meet the team, see how we got here and how we work with growing businesses.",
  path: "/about",
});

export default function Page() {
  return (
    <>
      <AboutJsonLd />
      <About />
    </>
  );
}
