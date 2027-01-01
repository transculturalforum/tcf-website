import assert from "node:assert/strict";
import { test } from "node:test";
import { linkWiki } from "./wiki.ts";

const islam = '<a href="/islam.html">Islam</a>';

test("links the first mention only, never the page itself or part of a word", () => {
  assert.equal(
    linkWiki("<p>Islamic art. Islam and Islam. Judaism.</p>", "judaism"),
    `<p>Islamic art. ${islam} and Islam. Judaism.</p>`,
  );
});

test("leaves headings and existing links alone", () => {
  const html = '<h2>Islam</h2><p><a href="/x">Judaism</a> <a href="/islam.html">here</a> Islam</p>';
  assert.equal(linkWiki(html), html);
});

test("shares what is already linked across one section", () => {
  const seen = new Set<string>();
  linkWiki("Islam", "", seen);
  assert.equal(linkWiki("Islam", "", seen), "Islam");
});

test("reads [[wiki]] marks and rejects unknown pages", () => {
  assert.equal(linkWiki("[[islam|Muslims]] and Islam"), '<a href="/islam.html">Muslims</a> and Islam');
  assert.throws(() => linkWiki("[[nope]]"), /unknown page/);
});
