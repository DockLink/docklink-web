/**
 * Copies the SEO fixes into the live CMS rows: search titles and descriptions
 * (data/seo.ts, through lib/cms/defaults.ts and serviceDefaults.ts) and the keyword
 * line under each page's H1 (subhead). Those columns only, on the product, service and
 * case-study listings and the six product and service pages; on each case study, only
 * its search title and description.
 *
 * Dry run (prints what would change):  npx tsx --env-file=.env scripts/cms/apply-seo.ts
 * Write the changes:                   npx tsx --env-file=.env scripts/cms/apply-seo.ts --apply
 *
 * Rows are matched by id. A row whose id isn't in the database is reported and skipped.
 */
import { createClient } from "@supabase/supabase-js";
import { DEFAULT_CASE_STUDIES, DEFAULT_CASE_STUDY_LISTING } from "../../lib/cms/caseStudyDefaults";
import { DEFAULT_LISTING, DEFAULT_PRODUCTS } from "../../lib/cms/defaults";
import { DEFAULT_SERVICE_LISTING, DEFAULT_SERVICES } from "../../lib/cms/serviceDefaults";

const apply = process.argv.includes("--apply");
const url = process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SECRET_KEY;
if (!url || !key) throw new Error("Needs SUPABASE_URL and SUPABASE_SECRET_KEY (run with --env-file=.env)");
const sb = createClient(url, key, { auth: { persistSession: false } });

type Patch = { table: string; id: string; values: Record<string, string> };
const seo = (d: { seoTitle: string; seoDescription: string; subhead: string }) => ({
  seo_title: d.seoTitle,
  seo_description: d.seoDescription,
  subhead: d.subhead,
});

const patches: Patch[] = [
  { table: "product_listing", id: "default", values: seo(DEFAULT_LISTING) },
  ...Object.values(DEFAULT_PRODUCTS).map((p) => ({ table: "products", id: p.id, values: seo(p) })),
  { table: "service_listing", id: "default", values: seo(DEFAULT_SERVICE_LISTING) },
  ...Object.values(DEFAULT_SERVICES).map((s) => ({ table: "services", id: s.id, values: seo(s) })),
  {
    table: "case_study_listing",
    id: "default",
    values: { seo_title: DEFAULT_CASE_STUDY_LISTING.seoTitle, seo_description: DEFAULT_CASE_STUDY_LISTING.seoDescription },
  },
  // Each case study: search title and description only (140–155 characters in the defaults)
  ...Object.values(DEFAULT_CASE_STUDIES).map((cs) => ({
    table: "case_studies",
    id: cs.id,
    values: { seo_title: cs.seoTitle, seo_description: cs.seoDescription },
  })),
];

async function main() {
  let changed = 0;
  for (const { table, id, values } of patches) {
    const { data, error } = await sb.from(table).select(Object.keys(values).join(", ")).eq("id", id).maybeSingle();
    if (error) throw new Error(`${table} ${id}: ${error.message}`);
    if (!data) {
      console.log(`skip  ${table} ${id}: not in the database`);
      continue;
    }
    const current = data as unknown as Record<string, string>;
    const diff = Object.fromEntries(Object.entries(values).filter(([k, v]) => current[k] !== v));
    if (!Object.keys(diff).length) continue;
    changed += 1;
    for (const [k, v] of Object.entries(diff)) console.log(`${table} ${id} ${k}:\n  - ${current[k]}\n  + ${v}`);
    if (apply) {
      const { error: updateError } = await sb.from(table).update(diff).eq("id", id);
      if (updateError) throw new Error(`${table} ${id}: ${updateError.message}`);
    }
  }
  console.log(`\n${changed} row(s) ${apply ? "updated" : "would change (dry run; pass --apply to write)"}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
