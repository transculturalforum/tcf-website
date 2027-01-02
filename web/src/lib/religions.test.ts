import assert from "node:assert/strict";
import { test } from "node:test";
import { getDirectory, getReligions } from "./religions.ts";

const religions = getReligions();

test("all 11 religions load, with unique section ids", () => {
  assert.equal(religions.length, 11);
  for (const r of religions) {
    assert.ok(r.name && r.intro && r.myths.length && r.icon, r.slug);
    const ids = r.sections.flatMap((s) => [s.id, ...s.subsections.map((p) => p.id)]);
    assert.equal(new Set(ids).size, ids.length, r.slug);
  }
});

test("the directory lists all 11", () => {
  assert.deepEqual(
    getDirectory().cards.map((c) => c.slug),
    religions.map((r) => r.slug),
  );
});
