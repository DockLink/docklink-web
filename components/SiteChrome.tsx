"use client";

import { usePathname } from "next/navigation";
import Footer from "@/components/Footer";
import { LandingFooter, LandingHeader } from "@/components/landing/LandingChrome";
import Navbar from "@/components/Navbar";
import RevealOnce from "@/components/motion/RevealOnce";
import ScrollRiseFallback from "@/components/motion/ScrollRiseFallback";
import SmoothScroll from "@/components/motion/SmoothScroll";
import SpotlightTracker from "@/components/motion/SpotlightTracker";

export default function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isPreview = pathname.startsWith("/admin/preview");
  const isAdmin = pathname.startsWith("/admin") && !isPreview;
  // Ad landing pages: logo and phone only, no menu or footer links to wander off through
  const isLanding = pathname === "/demo" || pathname.startsWith("/lp/");

  if (isAdmin) {
    return (
      <main id="main" className="flex-1 bg-surface">
        {children}
      </main>
    );
  }

  if (isPreview) {
    return children;
  }

  return (
    <>
      <SmoothScroll />
      <SpotlightTracker />
      <ScrollRiseFallback />
      <RevealOnce />
      {isLanding ? <LandingHeader /> : <Navbar />}
      <main id="main" className="flex-1">
        {children}
      </main>
      {isLanding ? <LandingFooter /> : <Footer />}
    </>
  );
}
