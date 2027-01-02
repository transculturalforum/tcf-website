// The religion pages and the directory (src/content/religions.json).
// Reads files, so it runs at build time only: client code may import its types, never its values.
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import data from "../content/religions.json" with { type: "json" };
import { withBase } from "./content.ts";
import { linkWiki } from "./wiki.ts";

// Font Awesome Free (CC BY 4.0); the comment in each file is kept out of the page.
const icon = (slug: string) =>
  readFileSync(resolve(process.cwd(), "src/assets/icons", `${slug}.svg`), "utf8")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace("<svg", '<svg aria-hidden="true" fill="currentColor"');

const addIcon = <T extends { slug: string }>(item: T) => ({ ...item, icon: icon(item.slug) });
const content = withBase(data);
// Wiki links: the first mention of another faith in each section.
const religions = content.religions.map((religion) => ({
  ...addIcon(religion),
  sections: religion.sections.map((section) => {
    const seen = new Set<string>();
    const link = (html: string) => linkWiki(html, religion.slug, seen);
    return {
      ...section,
      html: link(section.html),
      subsections: section.subsections.map((part) => ({ ...part, html: link(part.html) })),
    };
  }),
}));

export type Religion = (typeof religions)[number];
export const getReligions = () => religions;
export function getReligion(slug: string): Religion {
  const found = religions.find((r) => r.slug === slug);
  if (!found) throw new Error(`no religion "${slug}"`);
  return found;
}

export const getDirectory = () => ({
  ...content.directory,
  cards: content.directory.cards.map(addIcon),
});
export type DirectoryCard = ReturnType<typeof getDirectory>["cards"][number];
