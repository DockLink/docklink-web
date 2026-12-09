import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/company";
import { pageSeo } from "@/data/seo";
import { getCaseStudyListing, getPublishedCaseStudySummaries } from "@/lib/cms/caseStudies";
import { getProductListing, getPublishedProductSummaries } from "@/lib/cms/products";
import { getPublishedServiceSummaries, getServiceListing } from "@/lib/cms/services";

/**
 * lastmod is the real change date, never the build time:
 * - pages built from code use their `updated` date in data/seo.ts
 * - CMS pages use the later of that and the row's updated_at
 * - an overview page also changes when any page it lists changes
 * Ad landing pages (/lp/*) are noindex, so they are not listed.
 */
const latest = (...dates: (string | undefined)[]) => {
  const times = dates.filter(Boolean).map((d) => new Date(d as string).getTime()).filter((t) => !Number.isNaN(t));
  return times.length ? new Date(Math.max(...times)) : undefined;
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [productListing, products, serviceListing, services, caseListing, studies] = await Promise.all([
    getProductListing(),
    getPublishedProductSummaries(),
    getServiceListing(),
    getPublishedServiceSummaries(),
    getCaseStudyListing(),
    getPublishedCaseStudySummaries(),
  ]);
  const product = (slug: string) => products.find((p) => p.slug === slug)?.updatedAt;
  const service = (slug: string) => services.find((s) => s.slug === slug)?.updatedAt;

  const entries: { path: string; priority: number; lastModified?: Date }[] = [
    { path: "", priority: 1, lastModified: latest(pageSeo.home.updated) },
    {
      path: "/products",
      priority: 0.9,
      lastModified: latest(pageSeo.products.updated, productListing.updatedAt, ...products.map((p) => p.updatedAt)),
    },
    { path: "/products/erp", priority: 0.9, lastModified: latest(pageSeo.erp.updated, product("erp")) },
    { path: "/products/pos", priority: 0.9, lastModified: latest(pageSeo.pos.updated, product("pos")) },
    { path: "/products/doctor", priority: 0.8, lastModified: latest(pageSeo.doctor.updated, product("doctor")) },
    {
      path: "/services",
      priority: 0.9,
      lastModified: latest(pageSeo.services.updated, serviceListing.updatedAt, ...services.map((s) => s.updatedAt)),
    },
    { path: "/services/software", priority: 0.9, lastModified: latest(pageSeo.software.updated, service("software")) },
    { path: "/services/web", priority: 0.8, lastModified: latest(pageSeo.web.updated, service("web")) },
    { path: "/services/mobile", priority: 0.8, lastModified: latest(pageSeo.mobile.updated, service("mobile")) },
    {
      path: "/case-studies",
      priority: 0.8,
      lastModified: latest(pageSeo.caseStudies.updated, caseListing.updatedAt, ...studies.map((s) => s.updatedAt)),
    },
    { path: "/about", priority: 0.6, lastModified: latest(pageSeo.about.updated) },
    { path: "/contact", priority: 0.7, lastModified: latest(pageSeo.contact.updated) },
    { path: "/demo", priority: 0.6, lastModified: latest(pageSeo.demo.updated) },
  ];

  // Products and services only when published: an unpublished page isn't listed
  const published = new Set([
    ...products.map((p) => `/products/${p.slug}`),
    ...services.map((s) => `/services/${s.slug}`),
  ]);
  const visible = entries.filter((e) => !/^\/(products|services)\/[^/]+$/.test(e.path) || published.has(e.path));

  return [
    ...visible.map((e) => ({ url: `${SITE_URL}${e.path}`, priority: e.priority, lastModified: e.lastModified })),
    ...studies.map((study) => ({
      url: `${SITE_URL}/case-studies/${study.slug}`,
      lastModified: latest(study.updatedAt),
      priority: 0.7,
    })),
  ];
}
