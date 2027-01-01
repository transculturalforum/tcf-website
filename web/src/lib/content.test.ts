import assert from "node:assert/strict";
import { test } from "node:test";
import { pages, withBase } from "./content.ts";

test("links in the content move under the base path", () => {
  assert.deepEqual(withBase({ href: "%BASE%/islam.html" }), { href: "/islam.html" });
  assert.ok(!JSON.stringify(pages).includes("%BASE%"));
});
