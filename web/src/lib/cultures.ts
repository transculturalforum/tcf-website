// The only code that knows the markup of cultures.html.
import { cleanHtml, readPage, toNewUrl } from "./legacy.ts";

export type Option = { value: string; label: string };
export type Culture = {
  /** The old card id without "culture-", e.g. "persian". */
  id: string;
  name: string;
  tag: string;
  regions: string[];
  subregion: string;
  scope: string;
  population: number;
  languageFamilies: string[];
  faiths: string[];
  themes: string[];
  facts: { key: string; label: string; html: string }[];
  sections: { topic: string; title: string; html: string }[];
  gallery: { src?: string; alt: string; label: string; caption: string }[];
};

function load() {
  const page = readPage("cultures.html");
  const $ = page.$;
  const need = (selector: string) => {
    const found = $(selector);
    if (!found.length) throw new Error(`cultures.html: nothing matches "${selector}"`);
    return found;
  };
  return { ...page, need };
}

const text = (s: string) => s.replace(/\s+/g, " ").trim();

/** Every culture, in the old page's featured order. */
export function getCultures(): Culture[] {
  const { $, need } = load();
  return need(".culture-card")
    .toArray()
    .map((el) => {
      const card = $(el);
      const find = (selector: string) => {
        const found = card.find(selector);
        if (!found.length)
          throw new Error(`cultures.html: ${card.attr("id")} has no "${selector}"`);
        return found;
      };
      const data = (name: string) => {
        const value = card.attr(`data-${name}`);
        if (value === undefined)
          throw new Error(`cultures.html: ${card.attr("id")} has no ${name}`);
        return value;
      };
      return {
        id: card.attr("id")!.replace(/^culture-/, ""),
        name: text(find("h2").text()),
        tag: text(find(".region-tag").text()),
        regions: data("region").split(" "),
        subregion: data("subregion"),
        scope: data("scope"),
        population: Number(data("population")),
        languageFamilies: data("langfamily").split(" "),
        faiths: data("faiths").split(" "),
        themes: data("themes").split(" ").filter(Boolean),
        facts: find("[data-fact]")
          .toArray()
          .map((fact) => ({
            key: $(fact).attr("data-fact")!,
            label: text($(fact).find(".fact-label").text()),
            html: cleanHtml($(fact).find(".fact-value").html() ?? ""),
          })),
        sections: find(".culture-section")
          .toArray()
          .map((section) => {
            const body = $(section).clone();
            body.find("h4").remove();
            return {
              topic: $(section).attr("data-topic")!,
              title: text($(section).find("h4").text()),
              html: cleanHtml(body.html() ?? ""),
            };
          }),
        gallery: find(".gallery-item")
          .toArray()
          .map((item) => {
            const img = $(item).find("img");
            const src = img.attr("src");
            return {
              ...(src && { src: toNewUrl(src) }),
              alt: img.attr("alt") ?? "",
              label: text($(item).find(".gallery-item-placeholder span").text()),
              caption: text($(item).find(".gallery-item-caption").text()),
            };
          }),
      };
    });
}

/** The words around the cards: header, filter choices, spotlight and story form. */
export function getCulturesPage() {
  const { $, title, description, need } = load();
  const word = (selector: string) => text(need(selector).first().text());
  const options = (select: string): Option[] =>
    need(`${select} option`)
      .toArray()
      .map((o) => ({ value: $(o).attr("value") ?? "", label: text($(o).text()) }));
  const chips = (selector: string, key: "region" | "theme"): Option[] =>
    need(selector)
      .toArray()
      .map((b) => ({ value: $(b).attr(`data-${key}`)!, label: text($(b).text()) }));

  const script = need("script").text();
  const quotes = [
    ...script.matchAll(/quote: ("(?:\\.|[^"\\])*"),\s*author: ("(?:\\.|[^"\\])*")/g),
  ].map((m) => ({ quote: JSON.parse(m[1]!) as string, author: JSON.parse(m[2]!) as string }));
  if (!quotes.length) throw new Error("cultures.html: no spotlight quotes");

  return {
    title,
    description,
    heading: word(".cultures-header h1"),
    intro: word(".cultures-header p"),
    tip: word(".compare-instruction"),
    searchLabel: need("#culture-search").attr("placeholder")!,
    regions: chips("#region-filters .filter-btn", "region"),
    themes: chips(".theme-btn", "theme"),
    languageFamilies: options("#filter-langfamily"),
    scopes: options("#filter-scope"),
    populations: options("#filter-population"),
    sorts: options("#sort-cultures"),
    empty: { title: word("#empty-state-message h3"), text: word("#empty-state-message p") },
    spotlight: {
      title: word(".spotlight-header"),
      note: word(".spotlight-box > p:not([class])"),
      quotes,
    },
    story: {
      title: word(".story-sidebar-box h3"),
      intro: word(".story-sidebar-box > p"),
      cultures: options("#story-culture")
        .map((o) => o.value)
        .filter(Boolean),
    },
  };
}
export type CulturesPage = ReturnType<typeof getCulturesPage>;
