// The cultures and the words around them (src/content/cultures.json).
import data from "../content/cultures.json" with { type: "json" };
import { withBase } from "./content.ts";
import { linkWiki } from "./wiki.ts";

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

const content = withBase(data);

/** Every culture, in featured order. */
export const getCultures = () =>
  (content.cultures as Culture[]).map((culture) => ({
    ...culture,
    sections: culture.sections.map((s) => ({ ...s, html: linkWiki(s.html) })),
  }));

/** The words around the cards: header, filter choices, spotlight and story form. */
export const getCulturesPage = () => content.page;
export type CulturesPage = typeof content.page;
