// Length rules for search titles and descriptions (data/seo.ts). Plain code, so the
// admin editors (client components) can show the same counts the site checks.

export const TITLE_MAX = 60;
export const DESCRIPTION_MIN = 140;
export const DESCRIPTION_MAX = 155;

/** Hint under the CMS "SEO title" field */
export function seoTitleHint(value: string) {
  const n = value.trim().length;
  const base = `${n} of ${TITLE_MAX} characters. Put the page's keyword first; "| DocLink" is added at the end when it fits.`;
  return n > TITLE_MAX ? `Too long: ${base}` : base;
}

/** Hint under the CMS "SEO description" field */
export function seoDescriptionHint(value: string) {
  const n = value.trim().length;
  const base = `${n} characters (aim for ${DESCRIPTION_MIN}–${DESCRIPTION_MAX}), with the page's keyword.`;
  if (n < DESCRIPTION_MIN) return `Too short: ${base}`;
  if (n > DESCRIPTION_MAX) return `Too long: ${base}`;
  return base;
}
