/**
 * Copies the case-study wording and facts in lib/cms/caseStudyDefaults.ts into the live
 * CMS rows (CASE-STUDIES-PLAN.md, 0.1 and 0.4):
 * - listing: SEO, eyebrow, headline, subhead, CTA
 * - each study: industry, location, headline, subhead, SEO, quote text, and the new
 *   facts (built with, modules, before/after, timeline, size)
 * - stat labels and story sections: text only
 * It never adds, removes or reorders anything, and leaves published state, slugs, sort
 * order, stat numbers and quote names alone.
 *
 * Dry run (prints what would change):  npx tsx --env-file=.env scripts/cms/apply-case-study-copy.ts
 * Write the changes:                   npx tsx --env-file=.env scripts/cms/apply-case-study-copy.ts --apply
 *
 * Rows are matched by id. A row whose id isn't in the database is reported and skipped.
 */
import { createClient } from "@supabase/supabase-js";
import { DEFAULT_CASE_STUDIES, DEFAULT_CASE_STUDY_LISTING } from "../../lib/cms/caseStudyDefaults";

const apply = process.argv.includes("--apply");
const url = process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SECRET_KEY;
if (!url || !key) throw new Error("Needs SUPABASE_URL and SUPABASE_SECRET_KEY (run with --env-file=.env)");
const sb = createClient(url, key, { auth: { persistSession: false } });

type Patch = { table: string; id: string; values: Record<string, unknown> };
const patches: Patch[] = [];

const L = DEFAULT_CASE_STUDY_LISTING;
patches.push({
  table: "case_study_listing",
  id: "default",
  values: {
    seo_title: L.seoTitle,
    seo_description: L.seoDescription,
    eyebrow: L.eyebrow,
    headline: L.headline,
    subhead: L.subhead,
    cta_headline: L.cta.headline,
    cta_sub: L.cta.sub,
    cta_button_label: L.cta.buttonLabel,
  },
});

for (const cs of Object.values(DEFAULT_CASE_STUDIES)) {
  patches.push({
    table: "case_studies",
    id: cs.id,
    values: {
      industry: cs.industry,
      location: cs.location,
      headline: cs.headline,
      subhead: cs.subhead,
      seo_title: cs.seoTitle,
      seo_description: cs.seoDescription,
      quote_text: cs.quoteText,
      built_with: cs.builtWith,
      modules: cs.modules,
      before_items: cs.beforeItems,
      after_line: cs.afterLine,
      timeline: cs.timeline,
      team_size: cs.teamSize,
    },
  });
  for (const stat of cs.stats) {
    patches.push({ table: "case_study_stats", id: stat.id, values: { label: stat.label } });
  }
  for (const section of cs.sections) {
    patches.push({ table: "case_study_sections", id: section.id, values: { heading: section.heading, body: section.body } });
  }
}

// Key order doesn't count: Postgres stores jsonb object keys in its own order
const stable = (v: unknown): unknown =>
  Array.isArray(v)
    ? v.map(stable)
    : v && typeof v === "object"
      ? Object.fromEntries(Object.entries(v).sort(([a], [b]) => a.localeCompare(b)).map(([k, x]) => [k, stable(x)]))
      : v;
const same = (a: unknown, b: unknown) => JSON.stringify(stable(a)) === JSON.stringify(stable(b));
const show = (v: unknown) => (typeof v === "string" ? v : JSON.stringify(v));

async function main() {
  let changed = 0;
  for (const { table, id, values } of patches) {
    const { data, error } = await sb.from(table).select(Object.keys(values).join(", ")).eq("id", id).maybeSingle();
    if (error) throw new Error(`${table} ${id}: ${error.message}`);
    if (!data) {
      console.log(`skip  ${table} ${id}: not in the database`);
      continue;
    }
    const current = data as unknown as Record<string, unknown>;
    const diff = Object.fromEntries(Object.entries(values).filter(([k, v]) => !same(current[k], v)));
    if (!Object.keys(diff).length) continue;
    changed += 1;
    for (const [k, v] of Object.entries(diff)) console.log(`${table} ${id} ${k}:\n  - ${show(current[k])}\n  + ${show(v)}`);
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
