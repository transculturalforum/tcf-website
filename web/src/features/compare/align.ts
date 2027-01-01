// Puts two religions' headings on shared rows. Plain data in, plain data out (ported from the old page).
export type Block = { key: string; title: string; html: string };
export type Row = { a: Block[]; b: Block[]; matched: boolean };

export const headingKey = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/&/g, " and ")
    .replace(/[‘’'`]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

// Small words and religion names, so "Islam in America" and "Christianity in America" match.
const fillerWords = new Set(
  (
    "and the of a an in with as to for on its their " +
    "christianity christian christians islam islamic muslim muslims judaism jewish jews " +
    "hinduism hindu hindus buddhism buddhist buddhists sikhism sikh sikhs jainism jain jains " +
    "zoroastrianism zoroastrian zoroastrians bahai faith secular indigenous traditions worldviews humanism"
  ).split(" "),
);
const meaningWords = (key: string) =>
  new Set(key.split(" ").filter((w) => w && !fillerWords.has(w)));

export function headingsMatch(a: string, b: string) {
  if (a === b) return true;
  if (!a || !b) return false;
  if (a.startsWith(b + " ") || b.startsWith(a + " ")) return true;
  const wa = meaningWords(a);
  const wb = meaningWords(b);
  if (!wa.size || !wb.size) return false;
  const shared = [...wa].filter((w) => wb.has(w)).length;
  return shared / (wa.size + wb.size - shared) >= 0.6;
}

/** Matching headings share a row (each column keeps its order); the rest group between them. */
export function alignBlocks(listA: Block[], listB: Block[]) {
  const n = listA.length;
  const m = listB.length;
  const dp = Array.from({ length: n + 1 }, () => Array<number>(m + 1).fill(0));
  const match = (i: number, j: number) => headingsMatch(listA[i]!.key, listB[j]!.key);
  for (let i = n - 1; i >= 0; i--)
    for (let j = m - 1; j >= 0; j--)
      dp[i]![j] = match(i, j) ? dp[i + 1]![j + 1]! + 1 : Math.max(dp[i + 1]![j]!, dp[i]![j + 1]!);

  const rows: Row[] = [];
  let a: Block[] = [];
  let b: Block[] = [];
  const flush = () => {
    if (a.length || b.length) rows.push({ a, b, matched: false });
    a = [];
    b = [];
  };
  let i = 0;
  let j = 0;
  while (i < n || j < m) {
    if (i < n && j < m && match(i, j) && dp[i]![j] === dp[i + 1]![j + 1]! + 1) {
      flush();
      rows.push({ a: [listA[i++]!], b: [listB[j++]!], matched: true });
    } else if (j >= m || (i < n && dp[i + 1]![j]! >= dp[i]![j + 1]!)) a.push(listA[i++]!);
    else b.push(listB[j++]!);
  }
  flush();
  return rows;
}

export type Choice = { value: string; label: string; cells: [string, string] };

/** The "focus on one section" choices. `missing` is shown on the side without that section. */
export function sectionChoices(
  rows: Row[],
  titles: [string, string],
  missing: (title: string) => string,
) {
  return rows.flatMap((row): Choice[] => {
    const [a] = row.a;
    const [b] = row.b;
    if (row.matched && a && b) {
      if (!a.key) return [];
      const label = a.title === b.title ? a.title : `${a.title} / ${b.title}`;
      return [{ value: "both:" + a.key, label, cells: [a.html, b.html] }];
    }
    const only = (blocks: Block[], side: 0 | 1) =>
      blocks
        .filter((x) => x.key)
        .map((x): Choice => {
          const other = missing(titles[side === 0 ? 1 : 0]);
          return {
            value: `${side === 0 ? "a" : "b"}:${x.key}`,
            label: `${x.title} (${titles[side]} only)`,
            cells: side === 0 ? [x.html, other] : [other, x.html],
          };
        });
    return [...only(row.a, 0), ...only(row.b, 1)];
  });
}

/** Keep the reader's chosen section when the religions or subject change. */
export function keepChoice(choices: Choice[], previous: string) {
  if (!previous) return undefined;
  const bare = (v: string) => v.replace(/^(both|a|b):/, "");
  return (
    choices.find((c) => c.value === previous) ??
    choices.find((c) => headingsMatch(bare(c.value), bare(previous)))
  );
}
