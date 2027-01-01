// The only code that knows comparisons.html, and how a religion page splits into comparison subjects.
import * as cheerio from "cheerio";
import { headingKey, type Block } from "../features/compare/align.ts";
import { cleanHtml, readPage } from "./legacy.ts";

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

function load() {
  const page = readPage("comparisons.html");
  const need = (selector: string) => {
    const found = page.$(selector);
    if (!found.length) throw new Error(`comparisons.html: nothing matches "${selector}"`);
    return found;
  };
  return { ...page, need };
}

const text = (s: string) => s.replace(/\s+/g, " ").trim();

function selectOptions(select: string) {
  const { $, need } = load();
  return need(`${select} option`)
    .toArray()
    .map((o) => ({ value: $(o).attr("value") ?? "", label: text($(o).text()) }))
    .filter((o) => o.value);
}

export const getComparisonSubjects = () =>
  selectOptions("#religion-subject") as { value: Subject; label: string }[];
export const getCultureTopics = () => selectOptions("#culture-subject");

/** The religions on offer, in the old page's order. `page` is also the old file name. */
export function getComparisonReligions() {
  const { need } = load();
  const json = need("script")
    .text()
    .match(/const religionData = (\{[\s\S]*?\n\});/)?.[1];
  if (!json) throw new Error("comparisons.html: no religionData");
  return Object.entries(JSON.parse(json) as Record<string, { title: string; pageUrl: string }>).map(
    ([key, r]) => ({ key, title: r.title, page: r.pageUrl }),
  );
}

export function getComparisonsPage() {
  const { $, title, description, need } = load();
  const word = (selector: string) => text(need(selector).first().text());
  return {
    title,
    description,
    heading: word(".comparison-header h1"),
    intro: word(".comparison-header p"),
    religionHeading: text($("h2.section-title").eq(0).text()),
    cultureHeading: text($("h2.section-title").eq(1).text()),
    articlesHeading: text($("h2.section-title").eq(2).text()),
    religionIntro: text($(".engine-intro").eq(0).text()),
    cultureIntro: text($(".engine-intro").eq(1).text()),
    stayTuned: { title: word(".stay-tuned-title"), text: word(".stay-tuned-text") },
  };
}

// ---- Shared section names (copied from the old page's script) -------------
const worshipNames: [string, string[]][] = [
  [
    "Prayer and Worship",
    ["Meditation, Devotion, and Worship", "Prayer, Ceremony, and Worship", "Reflection and Ritual"],
  ],
  [
    "Charity",
    ["Generosity", "Service and Sharing", "Charity and Service", "Generosity and Sharing"],
  ],
  ["Fasting", ["Fasting and Restraint"]],
];
const sharedNames: Partial<Record<Subject, [string, string[]][]>> = {
  glance: [
    ["Approximate Number of Adherents", ["Approximate Number of People"]],
    [
      "Major Branches and Traditions",
      ["Major Families of Tradition", "Major Streams and Traditions"],
    ],
    ["Basic Beliefs", ["Basic Christian Beliefs", "Common Themes", "Basic Principles"]],
    ["Major Holidays", ["Major Ceremonies and Observances", "Notable Observances"]],
  ],
  principles: [
    [
      "God",
      [
        "Ultimate Reality and the Question of God",
        "The Universe and the Question of God",
        "The Creator and Spiritual Powers",
        "The Question of God",
      ],
    ],
    [
      "Prophets and Teachers",
      [
        "Prophets",
        "Prophets and Biblical Figures",
        "Patriarchs, Matriarchs, and Prophets",
        "The Buddha and Enlightened Beings",
        "Avatars and Divine Teachers",
        "The Ten Gurus",
        "Manifestations of God",
        "The Tirthankaras",
        "Teachers, Ancestors, and Culture Heroes",
        "Zarathushtra",
        "Thinkers and Teachers",
      ],
    ],
    [
      "Revelation",
      [
        "Revelation and Awakening",
        "Progressive Revelation",
        "Revelation and Knowledge",
        "Revelation and Sacred Knowledge",
        "Sources of Knowledge",
      ],
    ],
    [
      "Sacred Scriptures",
      [
        "Holy Scriptures",
        "The Qur'an",
        "The Hebrew Bible (Tanakh)",
        "The Buddhist Scriptures",
        "The Vedas",
        "The Guru Granth Sahib",
        "The Bahá'í Scriptures",
        "The Jain Scriptures (Agamas)",
        "Sacred Knowledge and Oral Tradition",
        "The Avesta",
        "Key Texts and Thinkers",
      ],
    ],
    [
      "Other Sacred Texts",
      [
        "Sunnah and Hadith",
        "The Talmud and Rabbinic Literature",
        "Epics, Puranas, and the Bhagavad Gita",
        "Other Sikh Texts",
        "Later Texts",
      ],
    ],
    [
      "Angels and Spiritual Beings",
      [
        "Spiritual Beings and Realms",
        "Deities and Spiritual Beings",
        "Spiritual Beings",
        "Divine and Spiritual Beings",
      ],
    ],
    [
      "Sin and Wrongdoing",
      [
        "Sin",
        "Karma and Wrongdoing",
        "Wrongdoing and Karma",
        "Wrongdoing",
        "Karma",
        "Wrongdoing and Imbalance",
      ],
    ],
    [
      "Repentance and Making Amends",
      [
        "Repentance",
        "Purification and Making Amends",
        "Repentance and Purification",
        "Repentance and Forgiveness",
        "Stopping and Removing Karma",
        "Restoring Balance",
        "Making Amends",
      ],
    ],
    ...worshipNames,
    [
      "Afterlife and Rebirth",
      [
        "Afterlife",
        "Rebirth and the Cycle of Samsara",
        "Rebirth",
        "Rebirth and Liberation",
        "Afterlife and the Ancestors",
      ],
    ],
    [
      "Heaven and Hell",
      [
        "Heaven",
        "Heaven and Eternal Life",
        "Hell",
        "Hell and Punishment",
        "Gehinnom",
        "Heavenly and Hell Realms",
        "Heavens and Hells",
      ],
    ],
    ["Liberation", ["Nirvana", "Moksha (Liberation)", "Liberation (Moksha)"]],
    ["Judgment", ["Moral Cause and Effect", "Judgment and Accountability", "Accountability"]],
    [
      "Free Will and Destiny",
      [
        "Free Will and Predestination",
        "Free Will and Providence",
        "Free Will and Conditions",
        "Free Will and Divine Will",
        "Free Will",
        "Fate and Responsibility",
      ],
    ],
    ["Family", ["Family and Kinship"]],
  ],
  guidance: [
    ["Business Ethics", ["Economic Ethics"]],
    ["Medicine and Healthcare", ["Medicine", "Medicine and Healing"]],
    ["Holidays", ["Holidays and Ceremonies"]],
    ["Community Life", ["Community"]],
    ["Charity", ["Charity and Sharing"]],
    ["Relationships With People of Other Faiths", ["Relationships With Other Faiths"]],
  ],
  history: [["Expansion", ["Expansion and Geographic Spread"]]],
  continuity: [
    ["Scriptures and Teachings", ["Sacred Knowledge and Teachings", "Key Texts and Ideas"]],
    [
      "Denominations and Schools",
      [
        "Major Denominations and Schools",
        "Major Denominations and Movements",
        "Diversity of Practice",
        "Community and Diversity",
        "Major Sects and Traditions",
        "Diversity of Traditions",
        "Traditions and Communities",
        "Major Movements and Viewpoints",
      ],
    ],
    [
      "Traditional and Modern Interpretations",
      [
        "Conservative and Progressive Interpretations",
        "Conservative, Reformist, and Progressive Interpretations",
        "Traditional and Progressive Interpretations",
        "Traditional, Modernist, and Engaged Buddhism",
        "Traditional and Reformist Interpretations",
        "Traditional and Blended Practice",
        "Different Approaches",
      ],
    ],
    [
      "Culture Versus Religion",
      [
        "Cultural Christianity vs. Religious Christianity",
        "Cultural Practices Versus Religious Requirements",
        "Cultural Practices Versus Religious Teaching",
        "Culture, Spirituality, and Commercialization",
        "Cultural Practices Versus Secular Beliefs",
      ],
    ],
    ["Scholarship", ["Indigenous Knowledge Systems"]],
  ],
  practices: worshipNames,
};
// Names that only differ by the religion's own name; these get the shared
// name without the small print.
const religionWord =
  "(?:the )?(?:christianity|islam|judaism|buddhism|hinduism|sikhism|bahai faith|jainism|" +
  "indigenous traditions|zoroastrianism|secular worldviews|secular humanism)";
const adjectiveWord =
  "(?:christian|islamic|jewish|buddhist|hindu|sikh|bahai|jain|zoroastrian|secular)";
const patternNames: [RegExp, string, boolean?][] = [
  [
    new RegExp("^where " + religionWord + " (?:is|are) (?:practiced|common)$"),
    "Where It Is Practiced",
  ],
  [new RegExp("^important (?:" + adjectiveWord + " )?terminology$"), "Important Terminology"],
  [new RegExp("^major " + adjectiveWord + " holidays$"), "Major Holidays"],
  [new RegExp("^" + adjectiveWord + " scholarship$"), "Scholarship"],
  [new RegExp("^" + religionWord + " in america$"), "In America"],
  [new RegExp("^" + religionWord + " and humanity$"), "Contributions to Humanity"],
  [new RegExp("^" + religionWord + " and knowledge$"), "Knowledge"],
  [new RegExp("^" + religionWord + " and justice$"), "Justice"],
  [new RegExp("^" + religionWord + " and human dignity$"), "Human Dignity"],
  [
    new RegExp(
      "^" +
        religionWord +
        " and (?:mercy|love|repairing the world|compassion|non violence|equality|unity|the environment|the earth|care for creation)$",
    ),
    "A Central Value",
    true,
  ],
  [new RegExp("^" + religionWord + " as .+"), "Faith in Practice", true],
];
const sharedNameLookup = new Map(
  Object.entries(sharedNames).map(([subject, list]) => [
    subject,
    new Map(list.flatMap(([shared, names]) => names.map((n) => [headingKey(n), shared] as const))),
  ]),
);

// Returns `original` when the page's own wording should still be shown.
function sharedName(title: string, subject: Subject) {
  const key = headingKey(title);
  const shared = sharedNameLookup.get(subject)?.get(key);
  if (shared) return { name: shared, original: title };
  for (const [pattern, name, showOriginal] of patternNames)
    if (pattern.test(key)) return { name, original: showOriginal ? title : "" };
  return { name: title, original: "" };
}

const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

/** One block per top-level h3, renamed to the shared names. */
function splitIntoBlocks(html: string, subject: Subject): Block[] {
  const $ = cheerio.load(html, null, false);
  type Draft = { key: string; title: string; parts: string[] };
  const blocks: Draft[] = [];
  let current: Draft = { key: "", title: "", parts: [] };
  const push = () => {
    if (current.parts.some((p) => p.trim())) blocks.push(current);
  };
  for (const node of $.root().contents().toArray()) {
    if (node.type === "tag" && node.name === "h3") {
      push();
      const own = $(node).text().trim();
      const { name, original } = sharedName(own, subject);
      // "Heaven" and "Hell" stay together under one shared name, the second as a subheading.
      const previous = blocks.at(-1);
      if (previous && previous.title === name && name !== own) {
        current = blocks.pop()!;
        current.parts.push(`<h4>${escape(original || own)}</h4>`);
        continue;
      }
      if (name !== own) $(node).text(name);
      current = { key: headingKey(name), title: name, parts: [$.html(node)] };
      if (original && headingKey(original) !== headingKey(name))
        current.parts.push(`<p><small>On this religion's page: ${escape(original)}</small></p>`);
      continue;
    }
    current.parts.push($.html(node));
  }
  push();
  return blocks.map(({ key, title, parts }) => {
    // two religions sit side by side, so ids would repeat
    const clean = cheerio.load(cleanHtml(parts.join("")), null, false);
    clean("[id]").removeAttr("id");
    return { key, title, html: clean.html().trim() };
  });
}

/** Everything one religion's page says, per subject. A subject the page lacks is an empty list. */
export function getReligionComparison(page: string): Record<Subject, Block[]> {
  const { $ } = readPage(page);
  const fail = (what: string): never => {
    throw new Error(`${page}: no ${what}`);
  };
  const section = (id: string) => {
    const found = $(`#${id}`);
    return found.length ? found : fail(`#${id}`);
  };
  type Part = ReturnType<typeof section>;
  // content without the section title and the tab buttons
  const inner = (el: Part) =>
    el
      .contents()
      .not("h2, .sub-tab-container")
      .toArray()
      .map((n) => $.html(n))
      .join("")
      .trim();
  const subTabs = (id: string) =>
    section(id)
      .children("div:not(.sub-tab-container)")
      .toArray()
      .map((d) => $(d));
  const join = (list: Part[]) => list.map(inner).join("\n");
  const body = (id: string) => (subTabs(id).length ? join(subTabs(id)) : inner(section(id)));
  const part = (id: string) =>
    `<h3>${escape(section(id).find("h2").first().text().trim())}</h3>\n${body(id)}`;

  // "Religion and Everyday Life" has twelve tabs: nine on daily life, two on contributions,
  // and a summary. "Core Beliefs" has eight; the fifth is prayer, charity and fasting.
  const life = subTabs("sec-everyday");
  const beliefs = subTabs("sec-beliefs");
  if (life.length < 12) fail("twelve tabs in #sec-everyday");
  if (beliefs.length < 5) fail("five tabs in #sec-beliefs");

  const html: Record<Subject, string> = {
    overview: inner(section("sec-intro")),
    glance: body("sec-glance"),
    principles: body("sec-beliefs"),
    guidance: join(life.slice(0, 9)),
    history: body("sec-history"),
    continuity: [part("sec-scriptures"), part("sec-denominations")].join("\n"),
    misconceptions: inner(section("sec-myths")),
    challenges: inner(section("sec-challenges")),
    practices: join([beliefs[4]!, life[11]!]),
    impact: join(life.slice(9, 11)),
  };
  return Object.fromEntries(
    Object.entries(html).map(([subject, h]) => [subject, splitIntoBlocks(h, subject as Subject)]),
  ) as Record<Subject, Block[]>;
}
