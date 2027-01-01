// The comparison engine's choices and each religion's text per subject.
import blocks from "../content/comparison-blocks.json" with { type: "json" };
import data from "../content/comparisons.json" with { type: "json" };
import type { Block } from "../features/compare/align.ts";
import { withBase } from "./content.ts";

export type Subject =
  | "overview"
  | "glance"
  | "principles"
  | "guidance"
  | "history"
  | "continuity"
  | "misconceptions"
  | "challenges"
  | "practices"
  | "impact";

const content = withBase(data);
const byPage = withBase(blocks) as Record<string, Record<Subject, Block[]>>;

export const getComparisonSubjects = () => content.subjects as { value: Subject; label: string }[];
export const getCultureTopics = () => content.cultureTopics;
/** The religions on offer, in order. `page` is the religion's page address. */
export const getComparisonReligions = () => content.religions;
export const getComparisonsPage = () => content.page;

/** Everything one religion's page says, per subject. A subject the page lacks is an empty list. */
export function getReligionComparison(page: string): Record<Subject, Block[]> {
  const found = byPage[page];
  if (!found) throw new Error(`no comparison text for "${page}"`);
  return found;
}
