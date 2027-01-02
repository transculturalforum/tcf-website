export type Facets<T> = Record<string, (item: T) => string[]>;

/** Lower case without accents or apostrophes, so "bahai" finds "Bahá’í". */
export const fold = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f'’]/g, "")
    .toLowerCase();

export function filterItems<T>(
  items: T[],
  query: string,
  selected: Record<string, string[]>,
  text: (item: T) => string,
  facets: Facets<T>,
) {
  const words = fold(query).split(/\s+/).filter(Boolean);
  return items.filter((item) => {
    const hay = fold(text(item));
    return (
      words.every((w) => hay.includes(w)) &&
      Object.entries(selected).every(
        ([key, values]) => !values.length || facets[key]!(item).some((v) => values.includes(v)),
      )
    );
  });
}
