import assert from "node:assert/strict";
import { test } from "node:test";
import { filterItems } from "./filter.ts";

const items = [
  { n: "Bahá’í Faith", r: ["asia"] },
  { n: "Yoruba", r: ["africa"] },
];
const run = (q: string, r: string[]) =>
  filterItems(items, q, { r }, (i) => i.n, { r: (i) => i.r }).map((i) => i.n);

test("search ignores accents; facets narrow", () => {
  assert.deepEqual(run("bahai", []), ["Bahá’í Faith"]);
  assert.deepEqual(run("", ["africa"]), ["Yoruba"]);
  assert.deepEqual(run("bahai", ["africa"]), []);
});
