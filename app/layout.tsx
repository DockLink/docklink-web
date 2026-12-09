import type { Metadata, Viewport } from "next";
import { company, SITE_URL } from "@/data/company";
import { pageSeo } from "@/data/seo";
import { Geist } from "next/font/google";
import SiteChrome from "@/components/SiteChrome";
import "./globals.css";

// Variable font: every weight from one file, no faux bold
const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

// Defaults for every page. Each page sets its own title, description and canonical
// (data/seo.ts); the share image comes from the nearest opengraph-image file.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: pageSeo.home.title,
    template: "%s | DocLink",
  },
  description: pageSeo.home.description,
  applicationName: company.name,
  openGraph: {
    type: "website",
    siteName: company.name,
    locale: "en_LK",
    title: pageSeo.home.title,
    description: pageSeo.home.description,
  },
  twitter: {
    card: "summary_large_image",
    title: pageSeo.home.title,
    description: pageSeo.home.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#1D4ED8",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geist.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white font-sans text-ink-2">
        <noscript>
          <style>{`.reveal,.scroll-rise,.scroll-zoom{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
