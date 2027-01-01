// The one place that knows the old site is plain HTML in the repo root.
// Domain modules (religions, cultures, ...) read pages through it, so the words have one owner.
// Relative imports with extensions, so `node` can run these modules in tests.
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import * as cheerio from "cheerio";
import { BASE } from "./base.ts";

// The build and the dev server both run from web/.
const ROOT = resolve(process.cwd(), "..");

/** An old page, ready to query. Throws if the file is missing, which fails the build. */
export function readPage(file: string) {
  const $ = cheerio.load(readFileSync(resolve(ROOT, file), "utf8"));
  const title = $("title")
    .text()
    .split(/ [|-] /)[0]!
    .trim();
  const description = $('meta[name="description"]').attr("content") ?? "";
  return { $, title, description };
}

/** An old address ("islam.html#sec-x", "images/a.jpg") as an address on the new site. */
export function toNewUrl(url: string) {
  if (/^([a-z]+:|\/\/|#)/i.test(url)) return url;
  return `${BASE}/${url.replace(/^\.?\//, "").replace(/^index\.html/, "")}`;
}

/** Inner HTML of an old fragment with its old styling and behaviour removed and links fixed. Ids are kept. */
export function cleanHtml(fragment: string) {
  const $ = cheerio.load(fragment, null, false);
  $("script, style, form, button, input, select, textarea, template, i[class*='fa-']").remove();
  $("*").each((_, el) => {
    const node = $(el);
    for (const name of Object.keys(node.attr() ?? {})) {
      if (name === "style" || name === "class" || name.startsWith("on")) node.removeAttr(name);
    }
    for (const name of ["href", "src"]) {
      const value = node.attr(name);
      if (value) node.attr(name, toNewUrl(value));
    }
    if (el.type === "tag" && el.name === "img") node.attr("loading", "lazy");
  });
  return $.html().trim();
}
