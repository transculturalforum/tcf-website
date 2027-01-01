import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { filterItems } from "@/features/filter/filter";
import { useFilter } from "@/features/filter/useFilter";
import type { Culture, CulturesPage, Option } from "@/lib/cultures";
import { ComparePanel } from "./ComparePanel";
import { CultureCard } from "./CultureCard";
import { GlanceTable } from "./GlanceTable";

const strip = (html: string) => html.replace(/<[^>]+>/g, " ");

const searchText = (c: Culture) =>
  [
    c.name,
    c.tag,
    ...c.facts.map((f) => `${f.label} ${strip(f.html)}`),
    ...c.sections.map((s) => `${s.title} ${strip(s.html)}`),
    ...c.gallery.map((g) => `${g.label} ${g.caption}`),
  ].join(" ");

// "100-500" from the old dropdown: at least 100, under 500 (millions)
const inRange = (population: number, range: string) => {
  const [min, max] = range.split("-").map(Number);
  return population >= min! && population < max!;
};

const byName = (a: Culture, b: Culture) => a.name.localeCompare(b.name);
const sorters: Record<string, (a: Culture, b: Culture) => number> = {
  az: byName,
  "pop-desc": (a, b) => b.population - a.population,
  "pop-asc": (a, b) => a.population - b.population,
  region: (a, b) => a.regions.join(" ").localeCompare(b.regions.join(" ")) || byName(a, b),
};

export function CulturesExplorer({ cultures, page }: { cultures: Culture[]; page: CulturesPage }) {
  const [themes, setThemes] = useState<string[]>([]);
  const [sort, setSort] = useState("default");
  const [view, setView] = useState("cards");
  const [opening, setOpening] = useState<string>();

  const facets: Record<string, (c: Culture) => string[]> = {
    region: (c) => c.regions,
    subregion: (c) => [c.subregion],
    faith: (c) => c.faiths,
    language: (c) => c.languageFamilies,
    scope: (c) => [c.scope],
    population: (c) =>
      page.populations.filter((o) => o.value && inRange(c.population, o.value)).map((o) => o.value),
  };
  // shared threads must all match, so they narrow the list before the either-or facets
  const themed = cultures.filter((c) => themes.every((t) => c.themes.includes(t)));
  const filter = useFilter(themed, searchText, facets);
  const shown = new Set(filter.results);
  const ordered = sorters[sort] ? [...cultures].sort(sorters[sort]) : cultures;
  const results = ordered.filter((c) => shown.has(c));

  const clear = () => {
    filter.clear();
    setThemes([]);
    setSort("default");
  };

  // Links like cultures.html#culture-persian: reveal that card even if filters or the table hide it.
  const openCard = (id: string) => {
    if (!filter.results.some((c) => c.id === id)) clear();
    setView("cards");
    setOpening(id);
  };
  // the listeners below are added once, so they need the latest openCard
  const latestOpen = useRef(openCard);
  latestOpen.current = openCard;
  useEffect(() => {
    const fromHash = () => {
      const id = decodeURIComponent(location.hash).replace(/^#culture-/, "");
      if (cultures.some((c) => c.id === id)) latestOpen.current(id);
    };
    // following the same link twice fires no hashchange
    const again = (e: MouseEvent) => {
      const link = (e.target as Element).closest<HTMLAnchorElement>('a[href*="#culture-"]');
      if (link && link.href === location.href) fromHash();
    };
    fromHash();
    addEventListener("hashchange", fromHash);
    document.addEventListener("click", again);
    return () => {
      removeEventListener("hashchange", fromHash);
      document.removeEventListener("click", again);
    };
  }, []);
  // runs after each render until the card is on screen (the search box clears with a delay)
  useEffect(() => {
    const card = opening ? document.getElementById(`culture-${opening}`) : null;
    if (!card || card.closest("[hidden]")) return;
    card.querySelector("details")!.open = true;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    card.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" });
    setOpening(undefined);
  });

  const faithNames = new Map<string, string>();
  for (const c of cultures) {
    const names = strip(c.facts.find((f) => f.key === "faiths")!.html)
      .split(",")
      .map((n) => n.trim());
    c.faiths.forEach((key, i) => faithNames.set(key, names[i] ?? key));
  }
  const regionCount = (region: string) =>
    filterItems(
      themed,
      filter.query,
      { ...filter.selected, region: region === "all" ? [] : [region] },
      searchText,
      facets,
    ).length;
  const regionLabel = (r: string) => page.regions.find((o) => o.value === r)?.label ?? r;

  const select = (label: string, value: string, options: Option[], set: (v: string) => void) => (
    <label className="flex flex-col gap-1 text-sm font-semibold">
      {label}
      <NativeSelect className="w-full" value={value} onChange={(e) => set(e.currentTarget.value)}>
        {options.map((o) => (
          <NativeSelectOption key={o.value} value={o.value}>
            {o.label}
          </NativeSelectOption>
        ))}
      </NativeSelect>
    </label>
  );
  const facetSelect = (label: string, key: string, options: Option[]) =>
    select(label, filter.selected[key]?.[0] ?? "", options, (v) =>
      filter.select(key, v ? [v] : []),
    );
  const chips = (
    label: string,
    value: string[],
    options: (Option & { count?: number })[],
    set: (v: string[]) => void,
    multiple = false,
  ) => (
    <div className="flex flex-col gap-1">
      <span className="text-sm font-semibold">{label}</span>
      <ToggleGroup
        multiple={multiple}
        variant="outline"
        aria-label={label}
        value={value}
        onValueChange={(v) => set(v as string[])}
        className="flex-wrap"
      >
        {options.map((o) => (
          <ToggleGroupItem key={o.value} value={o.value} className="min-h-9">
            {o.label}
            {o.count === undefined ? "" : ` (${o.count})`}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  );

  return (
    <div>
      <div className="mb-5 flex flex-col gap-4">
        <p className="text-sm text-muted-foreground">{page.tip}</p>
        <Input
          type="search"
          aria-label={page.searchLabel}
          placeholder={page.searchLabel}
          value={filter.query}
          onChange={(e) => filter.setQuery(e.currentTarget.value)}
          className="h-12"
        />
        {chips(
          "Location",
          [filter.selected.region?.[0] ?? "all"],
          page.regions.map((o) => ({ ...o, count: regionCount(o.value) })),
          (v) => filter.select("region", v[0] && v[0] !== "all" ? v : []),
        )}
        <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
          {facetSelect("Sub-region", "subregion", [
            { value: "", label: "Any sub-region" },
            ...[...new Set(cultures.map((c) => c.subregion))]
              .sort()
              .map((v) => ({ value: v, label: v })),
          ])}
          {facetSelect("Faith tradition", "faith", [
            { value: "", label: "Any faith" },
            ...[...faithNames]
              .map(([value, label]) => ({ value, label }))
              .sort((a, b) => a.label.localeCompare(b.label)),
          ])}
          {facetSelect("Language family", "language", page.languageFamilies)}
          {facetSelect("Type of culture", "scope", page.scopes)}
          {facetSelect("Population", "population", page.populations)}
          {select("Sort by", sort, page.sorts, setSort)}
        </div>
        {chips("Shared threads", themes, page.themes, setThemes, true)}
        <div className="flex flex-wrap items-center gap-3">
          <p role="status" className="mr-auto text-sm text-muted-foreground">
            {results.length === cultures.length
              ? `Showing all ${cultures.length} cultures`
              : `Showing ${results.length} of ${cultures.length} cultures`}
          </p>
          <Button variant="link" className="h-9 p-0 text-link" onClick={clear}>
            Clear filters
          </Button>
          <ToggleGroup
            variant="outline"
            aria-label="View"
            value={[view]}
            onValueChange={(v) => v[0] && setView(v[0] as string)}
          >
            <ToggleGroupItem value="cards" className="min-h-9">
              Cards
            </ToggleGroupItem>
            <ToggleGroupItem value="table" className="min-h-9">
              At a glance
            </ToggleGroupItem>
          </ToggleGroup>
        </div>
      </div>
      {view === "table" && results.length > 0 && (
        <GlanceTable cultures={results} regionLabel={regionLabel} onOpen={openCard} />
      )}
      {results.length === 0 && (
        <div className="rounded-2xl bg-secondary p-6 text-center">
          <h3 className="text-xl font-extrabold">{page.empty.title}</h3>
          <p>{page.empty.text}</p>
        </div>
      )}
      <div hidden={view !== "cards"} className="flex flex-col gap-4">
        {ordered.map((c) => (
          <CultureCard key={c.id} culture={c} hidden={!shown.has(c)} />
        ))}
      </div>
      <ComparePanel cultures={cultures} themes={page.themes} />
    </div>
  );
}
