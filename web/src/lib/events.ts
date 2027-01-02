// The calendar page (src/content/events.json).
import data from "../content/events.json" with { type: "json" };
import { withBase } from "./content.ts";

const content = withBase(data);
export const readEvents = () => content;
export type EventsData = typeof content;
