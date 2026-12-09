import Home from "@/components/pages/Home";
import { homeFaqs } from "@/data/faq";
import { pageSeo } from "@/data/seo";
import { HomeJsonLd, seoMetadata } from "@/lib/seo/pages";

export const metadata = seoMetadata({ ...pageSeo.home, path: "/" });

export default function Page() {
  return (
    <>
      <HomeJsonLd faq={homeFaqs} />
      <Home />
    </>
  );
}
