// The words live in src/content/*.json. Links in them start with "%BASE%/", so the site
// can be served from a domain root or from a sub-folder (GitHub Pages).
// Relative imports with extensions, so `node` can run these modules in tests.
import pagesData from "../content/pages.json" with { type: "json" };

const base = (import.meta.env?.BASE_URL ?? "/").replace(/\/$/, "");

export const withBase = <T>(data: T): T =>
  JSON.parse(JSON.stringify(data).replaceAll("%BASE%", base)) as T;

/** The words of the single pages and home page sections. */
export const pages = withBase(pagesData);
