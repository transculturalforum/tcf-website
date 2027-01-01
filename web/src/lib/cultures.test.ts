import assert from "node:assert/strict";
import { test } from "node:test";
import { getCultures, getCulturesPage } from "./cultures.ts";

const ids = [
  "african",
  "yoruba",
  "ethiopian",
  "latin_american",
  "brazilian",
  "mexican",
  "american",
  "arab",
  "persian",
  "turkish",
  "jewish",
  "indian",
  "han_chinese",
  "japanese",
  "korean",
  "filipino",
  "french",
  "italian",
  "greek",
  "polynesian",
];

test("all 20 cultures with their old ids and full content", () => {
  const cultures = getCultures();
  assert.deepEqual(
    cultures.map((c) => c.id),
    ids,
  );
  for (const c of cultures) {
    assert.deepEqual(c.sections.map((s) => s.topic).sort(), [
      "beliefs",
      "features",
      "food",
      "history",
    ]);
    assert.ok(
      c.sections.every((s) => s.html.startsWith("<p>")),
      c.id,
    );
    assert.equal(c.facts.length, 6, c.id);
    assert.equal(c.gallery.length, 3, c.id);
  }
});

test("page words, filters, quotes and story choices", () => {
  const page = getCulturesPage();
  assert.equal(page.regions.length, 7);
  assert.equal(page.themes.length, 6);
  assert.equal(page.spotlight.quotes.length, 4);
  assert.deepEqual(
    [...page.story.cultures].sort(),
    getCultures()
      .map((c) => c.name)
      .sort(),
  );
});
