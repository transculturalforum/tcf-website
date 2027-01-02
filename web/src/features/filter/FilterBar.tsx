import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import type { Filter } from "./useFilter";

/** The controls for useFilter: a search box, a chip row per facet, a result count. */
export function FilterBar<T>({
  filter,
  label,
  facetLabels = {},
}: {
  filter: Filter<T>;
  label: string;
  facetLabels?: Record<string, string>;
}) {
  return (
    <div className="mb-5 flex flex-col gap-3">
      <Input
        type="search"
        aria-label={label}
        placeholder={label}
        value={filter.query}
        onChange={(e) => filter.setQuery(e.currentTarget.value)}
        className="h-12 max-w-md"
      />
      {Object.entries(filter.options).map(([key, values]) => (
        <div key={key} className="flex flex-col gap-1">
          {facetLabels[key] && <span className="text-sm font-semibold">{facetLabels[key]}</span>}
          <ToggleGroup
            multiple
            variant="outline"
            aria-label={facetLabels[key] ?? key}
            value={filter.selected[key] ?? []}
            onValueChange={(v) => filter.select(key, v as string[])}
            className="flex-wrap"
          >
            {values.map((v) => (
              <ToggleGroupItem key={v} value={v} className="min-h-9 capitalize">
                {v}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>
      ))}
      <p className="flex items-center gap-3 text-sm text-muted-foreground" role="status">
        {filter.results.length} shown
        <Button variant="link" className="h-9 p-0 text-link" onClick={filter.clear}>
          Clear
        </Button>
      </p>
    </div>
  );
}
