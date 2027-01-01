import { Card, CardContent } from "@/components/ui/card";
import { FilterBar } from "@/features/filter/FilterBar";
import { useFilter } from "@/features/filter/useFilter";
import { href } from "@/lib/href";
import type { DirectoryCard } from "@/lib/religions";

export function ReligionDirectory({
  cards,
  searchLabel,
  searchHint,
  empty,
}: {
  cards: DirectoryCard[];
  searchLabel: string;
  searchHint: string;
  empty: { heading: string; text: string };
}) {
  // by name only, as on the old page
  const filter = useFilter(cards, (c) => c.search);
  return (
    <>
      <h2 className="mb-3 text-2xl font-extrabold">{searchLabel}</h2>
      <FilterBar filter={filter} label={searchHint} />
      {!filter.results.length && (
        <div className="py-8 text-center">
          <h3 className="text-xl font-extrabold">{empty.heading}</h3>
          <p className="text-muted-foreground">{empty.text}</p>
        </div>
      )}
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filter.results.map((c) => (
          <li key={c.slug} className="flex">
            <Card className="relative w-full pt-0 text-base">
              <div className={`grid h-24 place-items-center thread-${c.slug}`}>
                <span className="badge" dangerouslySetInnerHTML={{ __html: c.icon }} />
              </div>
              <CardContent className="flex grow flex-col gap-2">
                <h3 className="text-xl font-extrabold">{c.name}</h3>
                <p className="text-sm font-semibold text-muted-foreground">{c.subtitle}</p>
                <p>{c.description}</p>
                <a
                  className="mt-auto pt-2 font-bold text-link underline after:absolute after:inset-0"
                  href={href(`${c.slug}.html`)}
                >
                  {c.cta}
                </a>
              </CardContent>
            </Card>
          </li>
        ))}
      </ul>
    </>
  );
}
