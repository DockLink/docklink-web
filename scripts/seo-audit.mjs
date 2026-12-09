#!/usr/bin/env node
/**
 * SEO audit of a running site: every URL in the sitemap, plus /demo and the ad landing pages.
 * Checks the rules in data/seo.ts and the SEO plan:
 * - title ≤ 60 characters, description 140–155, one canonical, an og:image
 * - exactly one H1, and headings never skip a level (H2 → H4)
 * - every <img> has an alt attribute (alt="" only for decoration)
 * - JSON-LD parses, and lists the schema types found
 * - /lp/* pages are noindex; the other pages are not
 *
 * Usage:  npm run build && npm run start   (in another terminal)
 *         node scripts/seo-audit.mjs [base URL, default http://localhost:3000]
 * Exits with 1 when any page fails.
 */
const base = (process.argv[2] ?? "http://localhost:3000").replace(/\/$/, "");
const extra = ["/demo", "/lp/erp", "/lp/pos"];

const decode = (s) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
const meta = (html, attr, name) => {
  const tag = html.match(new RegExp(`<meta[^>]*${attr}="${name}"[^>]*>`, "i"))?.[0];
  return tag ? decode(tag.match(/content="([^"]*)"/i)?.[1] ?? "") : undefined;
};

async function urls() {
  const xml = await (await fetch(`${base}/sitemap.xml`)).text();
  const paths = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  return [...new Set([...paths, ...extra])];
}

function audit(path, html) {
  const problems = [];
  const title = decode(html.match(/<title>([^<]*)<\/title>/i)?.[1] ?? "");
  const description = meta(html, "name", "description") ?? "";
  if (!title) problems.push("no <title>");
  else if (title.length > 60) problems.push(`title ${title.length} chars: "${title}"`);
  if (description.length < 140 || description.length > 155) problems.push(`description ${description.length} chars`);
  const canonicals = html.match(/<link[^>]*rel="canonical"[^>]*>/gi) ?? [];
  if (canonicals.length !== 1) problems.push(`${canonicals.length} canonical links`);
  if (!meta(html, "property", "og:image")) problems.push("no og:image");

  const robots = meta(html, "name", "robots") ?? "";
  const noindex = /noindex/i.test(robots);
  if (path.startsWith("/lp/") && !noindex) problems.push("landing page is not noindex");
  if (!path.startsWith("/lp/") && noindex) problems.push("page is noindex");

  const levels = [...html.matchAll(/<h([1-6])[\s>]/gi)].map((m) => Number(m[1]));
  const h1s = levels.filter((l) => l === 1).length;
  if (h1s !== 1) problems.push(`${h1s} H1s`);
  if (levels[0] !== 1) problems.push(`first heading is H${levels[0]}`);
  for (let i = 1; i < levels.length; i++) {
    if (levels[i] > levels[i - 1] + 1) {
      problems.push(`heading skips H${levels[i - 1]} → H${levels[i]}`);
      break;
    }
  }

  const imgs = html.match(/<img\b[^>]*>/gi) ?? [];
  const noAlt = imgs.filter((t) => !/\salt=/i.test(t));
  if (noAlt.length) problems.push(`${noAlt.length} <img> without alt`);

  const types = new Set();
  for (const m of html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      const data = JSON.parse(m[1]);
      for (const node of data["@graph"] ?? [data]) [node["@type"]].flat().forEach((t) => types.add(t));
    } catch {
      problems.push("JSON-LD does not parse");
    }
  }
  return { title, h1: h1s, types: [...types], problems };
}

let failed = 0;
for (const path of await urls()) {
  const res = await fetch(`${base}${path}`);
  if (!res.ok) {
    console.log(`✗ ${path}  HTTP ${res.status}`);
    failed++;
    continue;
  }
  const r = audit(path, await res.text());
  if (r.problems.length) failed++;
  console.log(`${r.problems.length ? "✗" : "✓"} ${path}  [${r.types.join(", ") || "no schema"}]`);
  for (const p of r.problems) console.log(`    ${p}`);
}
console.log(failed ? `\n${failed} page(s) with problems` : "\nAll pages pass");
process.exit(failed ? 1 : 0);
