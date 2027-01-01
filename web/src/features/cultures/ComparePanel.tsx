import { useSelector } from "@tanstack/react-store";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import type { Culture, Option } from "@/lib/cultures";
import { href } from "@/lib/href";
import { Facts } from "./CultureCard";
import { clearCompare, compareStore, MAX_COMPARE } from "./compareStore";

const topics = [
  ["glance", "At a Glance"],
  ["beliefs", "Demographics & Beliefs"],
  ["food", "Culinary Traditions"],
  ["history", "History & Evolution"],
  ["features", "Notable Features"],
  ["all", "All Topics"],
] as const;

/** The floating bar and the side-by-side dialog for the ticked cultures. */
export function ComparePanel({ cultures, themes }: { cultures: Culture[]; themes: Option[] }) {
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
          <p className="rounded-xl bg-secondary p-3">
            {sharedThemes.length > 0 && (
              <>
                <strong>Shared threads:</strong> {sharedThemes.join(", ")}
              </>
            )}
            {sharedThemes.length > 0 && sharedFaiths.length > 0 && " · "}
            {sharedFaiths.length > 0 && (
              <>
                <strong>Faiths present in all:</strong> {sharedFaiths.join(", ")}
              </>
            )}
            {!sharedThemes.length &&
              !sharedFaiths.length &&
              "These cultures don't share any of our tagged threads, which makes for an interesting contrast."}
          </p>
          <div className="grid gap-4 md:auto-cols-fr md:grid-flow-col">
            {chosen.map((c) => (
              <div key={c.id} className="min-w-0 rounded-xl p-4 ring-1 ring-border">
                <h3 className="text-xl font-extrabold">{c.name}</h3>
                <p className="mb-4 text-muted-foreground">{c.tag}</p>
                {topic === "glance" ? (
                  <Facts facts={c.facts} />
                ) : (
                  c.sections
                    .filter((s) => topic === "all" || s.topic === topic)
                    .map((s) => (
                      <section key={s.topic} className="mb-5">
                        <h4 className="font-extrabold">{s.title}</h4>
                        <div className="prose-tcf" dangerouslySetInnerHTML={{ __html: s.html }} />
                      </section>
                    ))
                )}
              </div>
            ))}
          </div>
          <p>
            Want to compare any two cultures by a single topic? Try the{" "}
            <a className="text-link underline" href={href("comparisons.html")}>
              Culture Comparison Engine
            </a>
            .
          </p>
          <p>
            Want to compare any two cultures by a single topic? Try the{" "}
            <a
              className="text-link underline"
              href={`${import.meta.env.BASE_URL.replace(/\/$/, "")}/comparisons.html`}
            >
              Culture Comparison Engine
            </a>
            .
          </p>
        </DialogContent>
      </Dialog>
    </>
  );
}
