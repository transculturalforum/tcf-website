// The religion pages and the directory (src/content/religions.json).
// Reads files, so it runs at build time only: client code may import its types, never its values.
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import data from "../content/religions.json" with { type: "json" };
import { withBase } from "./content.ts";

// Font Awesome Free (CC BY 4.0); the comment in each file is kept out of the page.
const icon = (slug: string) =>
  readFileSync(resolve(process.cwd(), "src/assets/icons", `${slug}.svg`), "utf8")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace("<svg", '<svg aria-hidden="true"');

const addIcon = <T extends { slug: string }>(item: T) => ({ ...item, icon: icon(item.slug) });
const content = withBase(data);
const religions = content.religions.map(addIcon);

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
