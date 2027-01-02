import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { href } from "@/lib/href";
import { alignBlocks, keepChoice, sectionChoices, type Block } from "./align";
import { Columns } from "./Columns";
import { Picker, reveal } from "./Picker";

type Religion = { key: string; title: string; page: string };
type Page = Record<string, Block[]>;

const cache = new Map<string, Promise<Page>>();
function load(key: string) {
  let page = cache.get(key);
  if (!page) {
    page = fetch(href(`compare-data/${key}.json`)).then((r) => {
      if (!r.ok) throw new Error(`Could not load ${key}`);
      return r.json() as Promise<Page>;
    });
    page.catch(() => cache.delete(key));
    cache.set(key, page);
  }
  return page;
}

export function ReligionCompare({
  religions,
  subjects,
}: {
  religions: Religion[];
  subjects: { value: string; label: string }[];
}) {
  const [first, setFirst] = useState("");
  const [second, setSecond] = useState("");
  const [subject, setSubject] = useState("");
  const [section, setSection] = useState("");
  const [shown, setShown] = useState(false);
  const [problem, setProblem] = useState("");
  const [loaded, setLoaded] = useState<{ keys: string; pages?: [Page, Page] }>();

  const a = religions.find((r) => r.key === first);
  const b = religions.find((r) => r.key === second);
  const ready = a && b && first !== second && subject;
  const keys = `${first}+${second}`;

  useEffect(() => {
    if (!shown || !ready) return;
    let stale = false; // a newer choice was made while this one was loading
    Promise.all([load(first), load(second)]).then(
      (pages) => !stale && setLoaded({ keys, pages }),
      () => !stale && setLoaded({ keys }),
    );
    return () => {
      stale = true;
    };
  }, [shown, first, second, subject]);

  const run = () => {
    if (!first || !second || !subject)
      return setProblem("Please select two religions and the subject you wish to compare.");
    if (first === second) return setProblem("Please select two different religions to compare.");
    setProblem("");
    setShown(true);
  };

  const label = subjects.find((s) => s.value === subject)?.label ?? "";
  const pages = loaded?.keys === keys ? loaded.pages : undefined;
  let results;
  if (ready && pages) {
    const side = (page: Page, title: string): Block[] =>
      page[subject]?.length
        ? page[subject]
        : [
            {
              key: "",
              title: "",
              html: `<p><em>${title} does not have this section yet.</em></p>`,
            },
          ];
    const rows = alignBlocks(side(pages[0], a.title), side(pages[1], b.title));
    const choices = sectionChoices(
      rows,
      [a.title, b.title],
      (title) =>
        `<p><em>${title} has no matching section here. Choose "All sections" to read everything.</em></p>`,
    );
    const picked = keepChoice(choices, section);
    const head = (title: string) => `<h3>${title}</h3><p>${label}</p>`;
    const join = (blocks: Block[]) => blocks.map((x) => x.html).join("");
    results = (
      <>
        <div className="sticky top-0 z-10 bg-background py-2">
          <Picker
            label="Focus on one section (optional):"
            placeholder="All sections (focus on one…)"
            value={picked?.value ?? ""}
            options={choices}
            onChange={setSection}
          />
        </div>
        <Columns
          key={`${keys}+${subject}+${picked?.value}`}
          heads={[head(a.title), head(b.title)]}
          rows={picked ? [picked.cells] : rows.map((row) => [join(row.a), join(row.b)])}
          shorten={!picked}
        />
      </>
    );
  }

  const options = religions.map((r) => ({ value: r.key, label: r.title }));
  return (
    <div>
      <div className="grid gap-3 md:grid-cols-3">
        <Picker
          label="1. Select First Religion:"
          placeholder="-- Choose First Religion --"
          value={first}
          options={options}
          onChange={setFirst}
        />
        <Picker
          label="2. Select Second Religion:"
          placeholder="-- Choose Second Religion --"
          value={second}
          options={options}
          onChange={setSecond}
        />
        <Picker
          label="3. Select Subject:"
          placeholder="-- Choose Subject --"
          value={subject}
          options={subjects}
          onChange={setSubject}
        />
      </div>
      <Button size="lg" className="mt-4 h-11 px-6" onClick={run}>
        Compare Religions
      </Button>
      <p role="alert" className="mt-2 font-semibold">
        {problem}
      </p>
      {shown && ready && (
        <div ref={reveal} className="mt-4 scroll-mt-4">
          <h3 className="text-2xl font-extrabold">
            {a.title} &amp; {b.title}
          </h3>
          <p className="text-muted-foreground">Comparing: {label}</p>
          {results ?? (
            <p role="status" className="py-4">
              {loaded?.keys === keys
                ? "Sorry, the religion pages could not be loaded. Please check your connection and try again."
                : "Loading the religion pages…"}
            </p>
          )}
          <div className="mt-6 rounded-2xl bg-secondary p-5">
            <p>If you want to know more, visit the pages of the religions you chose.</p>
            <ul className="mt-2 flex flex-wrap gap-4 font-semibold text-link underline">
              {[a, b].map((r) => (
                <li key={r.key}>
                  <a href={href(r.page)}>Visit {r.title} Page</a>
                </li>
              ))}
              <li>
                <a href={href("religions.html")}>All Religions Directory</a>
              </li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
