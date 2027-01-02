// The short form of each religion, small enough to hand to a client island.
import { getReligions } from "./religions.ts";

export const faiths = getReligions().map(({ slug, name, myths, icon }) => ({
  slug,
  name,
  ...myths[0]!,
  icon,
}));
export type Faith = (typeof faiths)[number];
