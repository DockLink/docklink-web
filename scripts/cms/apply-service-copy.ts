/**
 * Copies the service-page wording in lib/cms/serviceDefaults.ts into the live CMS rows:
 * headlines, subheads, button labels, SEO descriptions, CTA and process text, and the
 * feature and process-step text. Text columns only. It never adds, removes or reorders
 * anything, and it leaves published state, slugs, links, stats and visual keys alone.
 *
 * Dry run (prints what would change):  npx tsx --env-file=.env scripts/cms/apply-service-copy.ts
 * Write the changes:                   npx tsx --env-file=.env scripts/cms/apply-service-copy.ts --apply
 *
 * Rows are matched by id. A row whose id isn't in the database is reported and skipped.
 */
import { createClient } from "@supabase/supabase-js";
import { DEFAULT_SERVICE_LISTING, DEFAULT_SERVICES } from "../../lib/cms/serviceDefaults";

const apply = process.argv.includes("--apply");
const url = process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SECRET_KEY;
if (!url || !key) throw new Error("Needs SUPABASE_URL and SUPABASE_SECRET_KEY (run with --env-file=.env)");
const sb = createClient(url, key, { auth: { persistSession: false } });

type Patch = { table: string; id: string; values: Record<string, string> };
const patches: Patch[] = [];

patches.push({
  table: "service_listing",
  id: "default",
  values: {
    seo_description: DEFAULT_SERVICE_LISTING.seoDescription,
    eyebrow: DEFAULT_SERVICE_LISTING.eyebrow,
    headline: DEFAULT_SERVICE_LISTING.headline,
    subhead: DEFAULT_SERVICE_LISTING.subhead,
    cta_headline: DEFAULT_SERVICE_LISTING.cta.headline,
    cta_sub: DEFAULT_SERVICE_LISTING.cta.sub,
    cta_button_label: DEFAULT_SERVICE_LISTING.cta.buttonLabel,
  },
});

for (const s of Object.values(DEFAULT_SERVICES)) {
  patches.push({
    table: "services",
    id: s.id,
    values: {
      tagline: s.tagline,
      listing_desc: s.listingDesc,
      listing_cta: s.listingCta,
      seo_description: s.seoDescription,
      headline: s.headline,
      subhead: s.subhead,
      primary_cta_label: s.primaryCtaLabel,
      process_eyebrow: s.processEyebrow,
      process_headline: s.processHeadline,
      process_sub: s.processSub,
      cta_headline: s.cta.headline,
      cta_sub: s.cta.sub,
      cta_button_label: s.cta.buttonLabel,
    },
  });
  for (const f of s.features) {
    patches.push({ table: "service_features", id: f.id, values: { label: f.label, title: f.title, body: f.body } });
  }
  for (const step of s.processSteps) {
    patches.push({ table: "service_process_steps", id: step.id, values: { title: step.title, sub: step.sub } });
  }
}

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
