import assert from "node:assert/strict";
import { test } from "node:test";
import { cleanHtml, toNewUrl } from "./legacy.ts";

test("old addresses move under the new base", () => {
  assert.equal(toNewUrl("index.html#about"), "/tcf-website/#about");
  assert.equal(toNewUrl("islam.html#sec-x"), "/tcf-website/islam.html#sec-x");
  assert.equal(toNewUrl("https://example.org"), "https://example.org");
  assert.equal(toNewUrl("#here"), "#here");
});

test("old styling and behaviour are removed, ids stay", () => {
  assert.equal(
    cleanHtml('<p id="a" class="x" style="c" onclick="y()">Hi<script>1</script></p>'),
    '<p id="a">Hi</p>',
  );
});
