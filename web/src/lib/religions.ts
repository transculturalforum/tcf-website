// The only code that knows the markup of the old religion pages and religions.html.
// Reads files, so it runs at build time only: client code may import its types, never its values.
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { cleanHtml, readPage, toNewUrl } from "./legacy.ts";

const SLUGS = [
  "christianity",
  "islam",
  "judaism",
  "hinduism",
  "buddhism",
  "sikhism",
  "bahai",
  "jainism",
  "indigenous",
  "zoroastrianism",
  "secular",
];

type Page = ReturnType<typeof readPage>["$"];

function find($: Page, file: string, selector: string) {
  const found = $(selector);
  if (!found.length) throw new Error(`${file}: nothing matches "${selector}"`);
  return found;
}

const text = (s: string) => s.replace(/\s+/g, " ").trim();

/** The photo behind an old page header, from its inline CSS variables. */
function banner($: Page, file: string) {
  const style = find($, file, "header.photo-banner").attr("style") ?? "";
  const src = /--banner:\s*url\('([^']+)'\)/.exec(style)?.[1];
  if (!src) throw new Error(`${file}: the header has no --banner photo`);
  return { src: toNewUrl(src), position: /--banner-pos:\s*([^;]+)/.exec(style)?.[1] ?? "center" };
}

// Font Awesome Free (CC BY 4.0); the comment in each file is kept out of the page.
const icon = (slug: string) =>
  readFileSync(resolve(process.cwd(), "src/assets/icons", `${slug}.svg`), "utf8")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace("<svg", '<svg aria-hidden="true"');

export function getReligion(slug: string) {
  const file = `${slug}.html`;
  const { $, description } = readPage(file);

  /** The words on the button that used to open this part. */
  const label = (id: string) => text(find($, file, `button[onclick*="'${id}'"]`).text());

  const sections = find($, file, ".template-section")
    .toArray()
    .map((el) => {
      const node = $(el);
      const id = node.attr("id");
      const heading = text(node.children("h2").text());
      if (!id || !heading) throw new Error(`${file}: a section has no id or heading`);
      const own = node.clone();
      own.children("h2, .sub-tab-container, .history-sub-section").remove();
      const subsections = node
        .children(".history-sub-section")
        .toArray()
        .map((sub) => {
          const subId = sub.attribs.id;
          if (!subId) throw new Error(`${file}: a part of "${id}" has no id`);
          return { id: subId, label: label(subId), html: cleanHtml($(sub).html() ?? "") };
        });
      return { id, label: label(id), heading, html: cleanHtml(own.html() ?? ""), subsections };
    });

  const myths = find($, file, "#sec-myths > p")
    .toArray()
    .map((el) => {
      const match = /^Myth:(.*?)Fact:(.*)$/.exec(text($(el).text()));
      if (!match) throw new Error(`${file}: a paragraph in #sec-myths is not "Myth: … Fact: …"`);
      return { myth: match[1]!.trim(), fact: match[2]!.trim() };
    });

  return {
    slug,
    name: text(find($, file, "header h1").text()),
    description,
    intro: text(find($, file, "header p").text()),
    banner: banner($, file),
    sections,
    myths,
    icon: icon(slug),
  };
}
export type Religion = ReturnType<typeof getReligion>;

export const getReligions = () => SLUGS.map(getReligion);

/** Everything religions.html says. */
export function getDirectory() {
  const file = "religions.html";
  const { $, title, description } = readPage(file);
  const one = (selector: string) => find($, file, selector);
  const words = (selector: string) => text(one(selector).text());
  const picture = one(".dawn-symbols img");

  return {
    title,
    description,
    heading: words("header h1"),
    intro: words("header p"),
    banner: banner($, file),
    symbols: {
      wide: toNewUrl(picture.attr("src")!),
      square: toNewUrl(one(".dawn-symbols source").attr("srcset")!),
      alt: picture.attr("alt")!,
    },
    overview: cleanHtml(one(".religion-overview-box").html()!),
    searchLabel: words(".search-label"),
    searchHint: one("#religion-search").attr("placeholder")!,
    empty: { heading: words("#empty-state-message h3"), text: words("#empty-state-message p") },
    cards: one("a.religion-card")
      .toArray()
      .map((el) => {
        const card = $(el);
        const slug = card.attr("href")!.replace(".html", "");
        const part = (selector: string) => text(card.find(selector).text());
        return {
          slug,
          name: part("h3"),
          search: card.attr("data-name")!,
          subtitle: part(".card-subtitle"),
          description: part(".card-description"),
          cta: part(".card-cta"),
          icon: icon(slug),
        };
      }),
  };
}
export type DirectoryCard = ReturnType<typeof getDirectory>["cards"][number];
