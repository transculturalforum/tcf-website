import { useDebouncedValue } from "@tanstack/react-pacer";
import { useState } from "react";
import { filterItems, type Facets } from "./filter.ts";

/** Text search plus facet chips over a list. Within a facet any chosen value matches; facets combine. */
export function useFilter<T>(items: T[], text: (item: T) => string, facets: Facets<T> = {}) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Record<string, string[]>>({});
  const [debounced] = useDebouncedValue(query, { wait: 150 });
  return {
    query,
    setQuery,
    selected,
    select: (facet: string, values: string[]) => setSelected((s) => ({ ...s, [facet]: values })),
    clear: () => {
      setQuery("");
      setSelected({});
    },
    options: Object.fromEntries(
      Object.entries(facets).map(([key, get]) => [key, [...new Set(items.flatMap(get))].sort()]),
    ),
    results: filterItems(items, debounced, selected, text, facets),
  };
}
export type Filter<T> = ReturnType<typeof useFilter<T>>;
