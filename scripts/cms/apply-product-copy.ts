/**
 * Copies the product-page wording in lib/cms/defaults.ts into the live CMS rows:
 * headlines, subheads, button labels, SEO descriptions, CTA text, module-group and
 * feature labels, and the module and feature text. Text columns only. It never
 * adds, removes or reorders anything, and it leaves published state, slugs,
 * links and visual keys alone.
 *
 * Dry run (prints what would change):  npx tsx --env-file=.env scripts/cms/apply-product-copy.ts
 * Write the changes:                   npx tsx --env-file=.env scripts/cms/apply-product-copy.ts --apply
 *
 * Rows are matched by id. A row whose id isn't in the database is reported and skipped.
 */
import { createClient } from "@supabase/supabase-js";
import { DEFAULT_LISTING, DEFAULT_PRODUCTS } from "../../lib/cms/defaults";

const apply = process.argv.includes("--apply");
const url = process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SECRET_KEY;
if (!url || !key) throw new Error("Needs SUPABASE_URL and SUPABASE_SECRET_KEY (run with --env-file=.env)");
const sb = createClient(url, key, { auth: { persistSession: false } });

type Patch = { table: string; id: string; values: Record<string, string> };
const patches: Patch[] = [];

patches.push({
  table: "product_listing",
  id: "default",
  values: {
    seo_description: DEFAULT_LISTING.seoDescription,
    eyebrow: DEFAULT_LISTING.eyebrow,
    headline: DEFAULT_LISTING.headline,
    subhead: DEFAULT_LISTING.subhead,
    cta_headline: DEFAULT_LISTING.cta.headline,
    cta_sub: DEFAULT_LISTING.cta.sub,
    cta_button_label: DEFAULT_LISTING.cta.buttonLabel,
  },
});

for (const p of Object.values(DEFAULT_PRODUCTS)) {
  patches.push({
    table: "products",
    id: p.id,
    values: {
      listing_cta: p.listingCta,
      seo_description: p.seoDescription,
      headline: p.headline,
      subhead: p.subhead,
      primary_cta_label: p.primaryCtaLabel,
      cta_headline: p.cta.headline,
      cta_sub: p.cta.sub,
      cta_button_label: p.cta.buttonLabel,
    },
  });
  for (const g of p.moduleGroups) {
    patches.push({
      table: "product_module_groups",
      id: g.id,
      values: { label: g.label, title: g.title, intro: g.intro },
    });
    for (const m of g.modules) {
      if (!m.detail) continue;
      patches.push({ table: "product_module_details", id: m.detail.id, values: { sub: m.detail.sub } });
      for (const b of m.detail.blocks) {
        patches.push({ table: "product_module_detail_blocks", id: b.id, values: { caption: b.caption } });
      }
    }
  }
  for (const f of p.features) {
    patches.push({ table: "product_features", id: f.id, values: { label: f.label, title: f.title, body: f.body } });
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
