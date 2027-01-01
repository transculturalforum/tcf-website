// Wiki links in content HTML. Write [[islam]] or [[islam|Muslim belief]] to link on purpose;
// the first plain mention of a page's name is linked without any mark-up.
import data from "../content/religions.json" with { type: "json" };

const base = (import.meta.env?.BASE_URL ?? "/").replace(/\/$/, "");
const targets = data.religions.map(({ slug, name }) => ({
  slug,
  names: name.includes("'") ? [name, name.replaceAll("'", "’")] : [name],
}));

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const link = (slug: string, label: string) => `<a href="${base}/${slug}.html">${label}</a>`;

/**
 * `self` is the page the text is on (it is never linked to itself). Pages in `seen` are already
 * linked; share one set between chunks that the reader sees as one section.
 */
export function linkWiki(html: string, self = "", seen = new Set<string>()): string {
  const marked = html.replace(
    /\[\[([\w-]+)(?:\|([^\]]+))?\]\]/g,
    (_, slug: string, label?: string) => {
      const target = targets.find((t) => t.slug === slug);
      if (!target) throw new Error(`wiki link to unknown page "${slug}"`);
      seen.add(slug);
      return link(slug, label ?? target.names[0]!);
    },
  );
  // Links already there count as that page's link.
  for (const [, slug] of marked.matchAll(/href="[^"]*\/([\w-]+)\.html/g)) seen.add(slug!);

  let closed = 0; // inside a link, heading or button
  return marked
    .split(/(<[^>]*>)/)
    .map((part) => {
      if (part.startsWith("<")) {
        if (/^<(a|h[1-6]|button)[\s>]/i.test(part)) closed++;
        else if (/^<\/(a|h[1-6]|button)>/i.test(part)) closed--;
        return part;
      }
      return closed ? part : linkText(part, self, seen);
    })
    .join("");
}

function linkText(text: string, self: string, seen: Set<string>): string {
  let first: { at: number; found: string; slug: string } | undefined;
  for (const { slug, names } of targets) {
    if (slug === self || seen.has(slug)) continue;
    const match = new RegExp(`(?<!\\p{L})(${names.map(escape).join("|")})(?!\\p{L})`, "u").exec(
      text,
    );
    if (match && (!first || match.index < first.at))
      first = { at: match.index, found: match[0], slug };
  }
  if (!first) return text;
  seen.add(first.slug);
  const rest = text.slice(first.at + first.found.length);
  return text.slice(0, first.at) + link(first.slug, first.found) + linkText(rest, self, seen);
}
