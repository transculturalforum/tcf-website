import { useSelector } from "@tanstack/react-store";
import { Fragment, useState, type CSSProperties } from "react";
import {
  CalendarDays,
  Languages,
  MapPin,
  Sparkles,
  Users,
  Utensils,
  type Icon,
} from "@/components/icons";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import dishData from "@/content/dishes.json";
import type { Culture, Option } from "@/lib/cultures";
import { href } from "@/lib/href";
import type { FaithIcons } from "./CultureCard";
import { clearCompare, compareStore, MAX_COMPARE } from "./compareStore";
import { flagsFor } from "./flags";

// one freely licensed photo per dish (content/dishes.json)
const dishes = dishData as Record<
  string,
  { name: string; file?: string; author?: string; license?: string; source?: string }[]
>;

const factIcons: Record<string, Icon> = {
  location: MapPin,
  population: Users,
  languages: Languages,
  faiths: Sparkles,
  festival: CalendarDays,
  dish: Utensils,
};

// one colour per compared culture, in the order they were ticked
const colours = [
  { fill: "bg-primary text-primary-foreground", edge: "border-l-primary", dot: "bg-primary" },
  { fill: "bg-link text-background", edge: "border-l-link", dot: "bg-link" },
  {
    fill: "bg-highlight text-highlight-foreground",
    edge: "border-l-highlight",
    dot: "bg-highlight",
  },
];

const topics = [
  ["glance", "At a Glance"],
  ["beliefs", "Demographics & Beliefs"],
  ["food", "Culinary Traditions"],
  ["history", "History & Evolution"],
  ["features", "Notable Features"],
  ["all", "All Topics"],
] as const;

/** The floating bar and the side-by-side dialog for the ticked cultures. */
export function ComparePanel({
  cultures,
  themes,
  faithIcons,
}: {
  cultures: Culture[];
  themes: Option[];
  faithIcons: FaithIcons;
}) {
  const { ids, full } = useSelector(compareStore, (s) => s);
  const [open, setOpen] = useState(false);
  const [topic, setTopic] = useState<string>("glance");
  const chosen = ids.flatMap((id) => cultures.find((c) => c.id === id) ?? []);

  const shared = (get: (c: Culture) => string[]) =>
    chosen.length ? get(chosen[0]!).filter((v) => chosen.every((c) => get(c).includes(v))) : [];
  const sharedThemes = shared((c) => c.themes).map(
    (t) => themes.find((o) => o.value === t)?.label ?? t,
  );
  // the faiths fact lists linked names in the same order as the faith keys
  const faithName = (key: string) => {
    const c = chosen[0]!;
    const html = c.facts.find((f) => f.key === "faiths")!.html.split(", ")[c.faiths.indexOf(key)];
    return html?.replace(/<[^>]+>/g, "") ?? key;
  };
  const sharedFaiths = shared((c) => c.faiths).map(faithName);
  // one dot stands for the same number of people in every column, 50 dots at most
  const largest = Math.max(0, ...chosen.map((c) => c.population));
  const perDot = [1, 2, 5, 10, 20, 50].find((n) => largest / n <= 50) ?? 100;

  return (
    <>
      {ids.length > 0 && (
        <div
          data-compare-bar
          className="sticky bottom-2 z-10 mt-4 flex flex-wrap items-center gap-3 rounded-2xl bg-header p-3 text-header-foreground shadow-lg"
        >
          <p className="mr-auto font-semibold">
            {ids.length} Cultures Selected (Max {MAX_COMPARE})
          </p>
          <p role="status" className="text-sm">
            {full ? `You can compare up to ${MAX_COMPARE} cultures at a time.` : ""}
          </p>
          <Button variant="secondary" className="h-11" onClick={clearCompare}>
            Clear
          </Button>
          <Button
            variant="secondary"
            className="h-11 font-bold"
            disabled={ids.length < 2}
            title={ids.length < 2 ? "Select at least two cultures" : undefined}
            onClick={() => setOpen(true)}
          >
            Compare Now
          </Button>
        </div>
      )}
      <Dialog open={open} onOpenChange={(next) => setOpen(next)}>
        <DialogContent className="max-h-[85dvh] overflow-y-auto p-5 sm:max-w-5xl">
          <DialogTitle className="text-2xl font-extrabold">Culture Comparison</DialogTitle>
          <DialogDescription>
            Explore the unique traditions and histories of your selected cultures side-by-side.
          </DialogDescription>
          <ToggleGroup
            variant="outline"
            aria-label="Topic"
            value={[topic]}
            onValueChange={(v) => v[0] && setTopic(v[0] as string)}
            className="flex-wrap"
          >
            {topics.map(([value, label]) => (
              <ToggleGroupItem key={value} value={value} className="min-h-9">
                {label}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
          <div className="rounded-xl bg-secondary p-3">
            {sharedThemes.length + sharedFaiths.length > 0 ? (
              <ul className="flex flex-wrap items-center gap-2 text-sm font-semibold">
                <li className="mr-1">In common:</li>
                {[...sharedFaiths, ...sharedThemes].map((name) => (
                  <li
                    key={name}
                    className="rounded-full bg-highlight px-3 py-1 text-highlight-foreground"
                  >
                    {name}
                  </li>
                ))}
              </ul>
            ) : (
              <p>
                These cultures don't share any of our tagged threads, which makes for an interesting
                contrast.
              </p>
            )}
          </div>
          <div
            className="grid gap-x-3 gap-y-2 md:grid-cols-[repeat(var(--n),minmax(0,1fr))]"
            style={{ "--n": chosen.length } as CSSProperties}
          >
            <div className="col-span-full grid grid-cols-[repeat(var(--n),minmax(0,1fr))] gap-3">
              {chosen.map((c, i) => (
                <div
                  key={c.id}
                  className="flex flex-col overflow-hidden rounded-xl ring-1 ring-border"
                >
                  <img
                    src={c.gallery.find((g) => g.src)?.src}
                    alt=""
                    className="aspect-[16/9] w-full object-cover object-[50%_30%] md:aspect-[5/2]"
                  />
                  <div className={`flex-1 p-2 sm:p-3 ${colours[i]!.fill}`}>
                    <ul className="mb-2 flex flex-wrap gap-1">
                      {flagsFor(c.id).map((flag) => (
                        <li key={flag.name}>
                          <img
                            src={flag.src}
                            alt={flag.name}
                            title={flag.name}
                            width={32}
                            height={24}
                            className="h-auto w-6 rounded-sm sm:w-8"
                          />
                        </li>
                      ))}
                    </ul>
                    <h3 className="text-base sm:text-xl">{c.name}</h3>
                    <p className="text-xs sm:text-sm">{c.tag}</p>
                    <ul className="mt-2 flex flex-col gap-1 text-xs font-semibold sm:text-sm">
                      {c.faiths.map((key) => (
                        <li key={key} className="flex items-center gap-1.5">
                          <span
                            aria-hidden="true"
                            className="block size-4 flex-none *:size-full"
                            dangerouslySetInnerHTML={{ __html: faithIcons[key]?.icon ?? "" }}
                          />
                          {faithIcons[key]?.name}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
            {topic === "glance" &&
              chosen[0]?.facts.map((row) => {
                const RowIcon = factIcons[row.key] ?? Sparkles;
                return (
                  <Fragment key={row.key}>
                    <h4 className="col-span-full mt-3 flex items-center gap-2 font-heading">
                      <RowIcon aria-hidden="true" className="size-5 text-link" />
                      {row.label}
                      {row.key === "population" && (
                        <span className="ml-auto font-sans text-sm text-muted-foreground">
                          1 dot = {perDot} million
                        </span>
                      )}
                    </h4>
                    {chosen.map((c, i) => {
                      const fact = c.facts.find((f) => f.key === row.key);
                      return (
                        <div
                          key={c.id}
                          className={`min-w-0 rounded-lg border-l-4 bg-secondary px-3 py-2 text-sm ${colours[i]!.edge}`}
                        >
                          <p className="font-bold md:sr-only">{c.name}</p>
                          {row.key === "population" && (
                            <div aria-hidden="true" className="mb-2 flex flex-wrap gap-1">
                              {Array.from({ length: Math.ceil(c.population / perDot) }, (_, n) => (
                                <span
                                  key={n}
                                  className="size-3 overflow-hidden rounded-full bg-card"
                                >
                                  <span
                                    className={`block h-full ${colours[i]!.dot}`}
                                    style={{
                                      width: `${Math.min(1, c.population / perDot - n) * 100}%`,
                                    }}
                                  />
                                </span>
                              ))}
                            </div>
                          )}
                          {row.key === "dish" && (
                            <ul className="mb-1 grid grid-cols-[repeat(auto-fill,minmax(6.5rem,1fr))] gap-2">
                              {dishes[c.id]?.map((dish) => (
                                <li key={dish.name}>
                                  {dish.file && (
                                    <img
                                      src={href(`images/dishes/${dish.file}`)}
                                      alt=""
                                      loading="lazy"
                                      className="aspect-square w-full rounded-lg object-cover"
                                    />
                                  )}
                                  <p className="mt-1 font-semibold">{dish.name}</p>
                                </li>
                              ))}
                            </ul>
                          )}
                          {row.key === "dish" && dishes[c.id] ? null : row.key === "faiths" ? (
                            <ul className="flex flex-wrap gap-2">
                              {c.faiths.map((key, n) => (
                                <li
                                  key={key}
                                  className="flex items-center gap-1.5 rounded-full bg-card px-3 py-1 font-semibold ring-1 ring-border"
                                >
                                  <span
                                    aria-hidden="true"
                                    className="block size-4 text-link *:size-full"
                                    dangerouslySetInnerHTML={{
                                      __html: faithIcons[key]?.icon ?? "",
                                    }}
                                  />
                                  <span
                                    className="[&_a]:underline"
                                    dangerouslySetInnerHTML={{
                                      __html: fact?.html.split(", ")[n] ?? key,
                                    }}
                                  />
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <p
                              className="[&_a]:text-link [&_a]:underline"
                              dangerouslySetInnerHTML={{ __html: fact?.html ?? "" }}
                            />
                          )}
                        </div>
                      );
                    })}
                  </Fragment>
                );
              })}
            {topic !== "glance" &&
              chosen.map((c, i) => (
                <div
                  key={c.id}
                  className={`min-w-0 rounded-lg border-l-4 bg-secondary p-3 ${colours[i]!.edge}`}
                >
                  <p className="mb-2 font-bold md:sr-only">{c.name}</p>
                  {c.sections
                    .filter((s) => topic === "all" || s.topic === topic)
                    .map((s) => (
                      <section key={s.topic} className="mb-5">
                        <h4 className="font-heading">{s.title}</h4>
                        <div className="prose-tcf" dangerouslySetInnerHTML={{ __html: s.html }} />
                      </section>
                    ))}
                </div>
              ))}
          </div>
          {topic === "glance" && (
            <details className="text-sm text-muted-foreground">
              <summary className="cursor-pointer">Food photo credits (Wikimedia Commons)</summary>
              <ul className="mt-2">
                {chosen.flatMap((c) =>
                  (dishes[c.id] ?? []).map(
                    (dish) =>
                      dish.source && (
                        <li key={`${c.id}-${dish.name}`}>
                          <a className="underline" href={dish.source}>
                            {dish.name}
                          </a>
                          : {dish.author}, {dish.license}
                        </li>
                      ),
                  ),
                )}
              </ul>
            </details>
          )}
          <p>
            Want to compare any two cultures by a single topic? Try the{" "}
            <a className="text-link underline" href={href("comparisons.html")}>
              Culture Comparison Engine
            </a>
            .
          </p>
        </DialogContent>
      </Dialog>
    </>
  );
}
