import assert from "node:assert/strict";
import { test } from "node:test";
import { readEvents } from "../../lib/events.ts";
import { passed } from "./passed.ts";

test("an observance passes after its last day", () => {
  const now = new Date("March 8, 2027 12:00");
  assert.equal(passed("Feb 8 - Mar 8, 2027", now), false);
  assert.equal(passed("February 6, 2027", now), true);
  assert.equal(passed("March 28, 2027 (Orthodox: May 2)", now), false);
  assert.equal(passed("Dec 24, 2027 - Jan 1, 2028", now), false);
});

test("every date on the calendar can be read", () => {
  for (const e of readEvents().events) assert.ok(passed(e.date, new Date("2030-01-01")), e.date);
});
