import assert from "node:assert/strict";
import { test } from "node:test";
import { readEvents } from "./events.ts";

test("every calendar card has a title, date, category and text", () => {
  const { events, tabs } = readEvents();
  assert.equal(tabs.length, 2);
  assert.ok(events.length >= 16);
  for (const e of events) assert.ok(e.title && e.date && e.type && e.html, e.title);
});
