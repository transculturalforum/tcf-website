import assert from "node:assert/strict";
import { test } from "node:test";
import { alignBlocks } from "../features/compare/align.ts";
import {
  getComparisonReligions,
  getComparisonSubjects,
  getCultureTopics,
  getReligionComparison,
} from "./comparisons.ts";

test("every subject resolves for every religion", () => {
  const religions = getComparisonReligions();
  const subjects = getComparisonSubjects();
  assert.equal(religions.length, 11);
  assert.equal(subjects.length, 10);
  assert.equal(getCultureTopics().length, 5);
  for (const religion of religions) {
    const data = getReligionComparison(religion.page);
    assert.deepEqual(
      Object.keys(data),
      subjects.map((s) => s.value),
    );
    for (const { value } of subjects)
      assert.ok(data[value].length && data[value].every((b) => b.html), `${religion.key} ${value}`);
  }
});

test("shared names put the same topic on one row", () => {
  const islam = getReligionComparison("islam.html");
  const judaism = getReligionComparison("judaism.html");
  const rows = alignBlocks(islam.principles, judaism.principles);
  const matched = rows.filter((r) => r.matched).map((r) => r.a[0]!.title);
  for (const name of ["God", "Prophets and Teachers", "Sacred Scriptures"])
    assert.ok(matched.includes(name), `${name} in ${matched}`);
});
