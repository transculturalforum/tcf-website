import { useEffect, useState } from "react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { FilterBar } from "@/features/filter/FilterBar";
import { useFilter } from "@/features/filter/useFilter";
import type { EventsData } from "@/lib/events";
import { passed } from "./passed";

/** The two calendar tabs. Both are in the HTML; the chosen one is shown. */
export function EventsCalendar({ data }: { data: EventsData }) {
  const [tab, setTab] = useState(data.tabs[0]!);
  const filter = useFilter(data.events, (e) => `${e.title} ${e.date} ${e.type}`, {
    type: (e) => [e.type],
  });
  // set after load: the page is built ahead of time, so only the reader knows today
  const [now, setNow] = useState<Date>();
  useEffect(() => setNow(new Date()), []);
  return (
    <>
      <ToggleGroup
        variant="outline"
        aria-label="Calendar"
        value={[tab]}
        onValueChange={(v) => v[0] && setTab(v[0] as string)}
        className="mb-6 flex-wrap"
      >
        {data.tabs.map((t) => (
          <ToggleGroupItem key={t} value={t} className="min-h-11 px-4">
            {t}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>

      <div hidden={tab !== data.tabs[0]}>
        <h2 className="mb-4 text-3xl font-extrabold">{data.tcf.heading}</h2>
        <div className="rounded-2xl bg-secondary p-6 text-center">
          <h3 className="text-2xl font-extrabold">{data.tcf.stayTitle}</h3>
          <p className="mt-2">{data.tcf.stayText}</p>
        </div>
      </div>

      <div hidden={tab !== data.tabs[1]}>
        <h2 className="mb-2 text-3xl font-extrabold">{data.cultures.heading}</h2>
        <p className="mb-5 max-w-[70ch] text-muted-foreground">{data.cultures.intro}</p>
        <FilterBar filter={filter} label="Search the calendar" />
        <ul className="grid gap-4">
          {filter.results.map((e) => (
            <li
              key={e.title}
              className={`rounded-2xl p-5 ring-1 ring-border ${now && passed(e.date, now) ? "bg-muted" : "bg-card"}`}
            >
              <h3 className="text-xl font-extrabold">{e.title}</h3>
              <p className="font-semibold">
                {e.date}
                {now && passed(e.date, now) && (
                  <span className="text-muted-foreground"> · Passed</span>
                )}
              </p>
              <p
                className="mt-2 max-w-[70ch] [&_strong]:mt-2 [&_strong]:block"
                dangerouslySetInnerHTML={{ __html: e.html }}
              />
              <p className="mt-3 text-sm font-semibold text-muted-foreground">{e.type}</p>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
