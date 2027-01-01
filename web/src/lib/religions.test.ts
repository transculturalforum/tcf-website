import assert from "node:assert/strict";
import { test } from "node:test";
import * as cheerio from "cheerio";
import { readPage } from "./legacy.ts";
import { getDirectory, getReligions } from "./religions.ts";

const religions = getReligions();
const squash = (s: string) => s.replace(/\s+/g, "");

test("all 11 religions load", () => {
  assert.equal(religions.length, 11);
  for (const r of religions) assert.ok(r.name && r.intro && r.myths.length && r.icon, r.slug);
});

test("every old id and every old word of the content is carried over", () => {
  for (const r of religions) {
    const { $ } = readPage(`${r.slug}.html`);
    const old = $(".template-content-area");
    const ids = r.sections.flatMap((s) => [s.id, ...s.subsections.map((p) => p.id)]);
    assert.deepEqual(
      ids,
      old
        .find("[id]")
        .toArray()
        .map((el) => el.attribs.id),
      r.slug,
    );

    old.find("button").remove();
    const html = r.sections
      .map((s) => `<h2>${s.heading}</h2>${s.html}${s.subsections.map((p) => p.html).join("")}`)
      .join("");
    assert.equal(squash(cheerio.load(html).text()), squash(old.text()), r.slug);
  }
});

test("the directory lists all 11", () => {
  assert.deepEqual(
    getDirectory().cards.map((c) => c.slug),
    religions.map((r) => r.slug),
  );
});
