import About from "@/components/pages/About";
import { pageSeo } from "@/data/seo";
import { AboutJsonLd, seoMetadata } from "@/lib/seo/pages";

export const metadata = seoMetadata({ ...pageSeo.about, path: "/about" });

export default function Page() {
  return (
    <>
      <AboutJsonLd />
      <About />
    </>
  );
}
