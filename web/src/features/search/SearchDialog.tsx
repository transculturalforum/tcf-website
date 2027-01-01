import { useHotkey } from "@tanstack/react-hotkeys";
import { useDebouncedValue } from "@tanstack/react-pacer";
import { SearchIcon } from "@/components/icons";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

type Hit = { url: string; title: string; excerpt: string };
type Pagefind = {
  options: (o: { baseUrl: string }) => Promise<void>;
  search: (q: string) => Promise<{
    results: {
      data: () => Promise<{
        url: string;
        excerpt: string;
        meta: { title: string };
        sub_results: { url: string; title: string; excerpt: string }[];
      }>;
    }[];
  }>;
};

let loading: Promise<Pagefind> | undefined;
// The index is written by `pagefind` after the build, so it does not exist in `pnpm dev`.
const load = (base: string) =>
  (loading ??= import(/* @vite-ignore */ `${base}pagefind/pagefind.js`).then(
    async (p: Pagefind) => {
      await p.options({ baseUrl: base });
      return p;
    },
  ));

/** Site search. Opens from the header button or the "/" key. */
export function SearchDialog({ base }: { base: string }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [debounced] = useDebouncedValue(query, { wait: 200 });
  const [state, setState] = useState<{ query: string; hits: Hit[]; failed?: boolean }>({
    query: "",
    hits: [],
  });
  useHotkey("/", () => setOpen(true));

  useEffect(() => {
    let stale = false;
    if (!debounced.trim()) return;
    load(base)
      .then(async (pagefind) => {
        const found = await pagefind.search(debounced);
        const pages = await Promise.all(found.results.slice(0, 8).map((r) => r.data()));
        const hits = pages.flatMap((p) =>
          p.sub_results.slice(0, 2).map((s) => ({
            url: s.url,
            title: s.title === p.meta.title ? s.title : `${p.meta.title} › ${s.title}`,
            excerpt: s.excerpt,
          })),
        );
        if (!stale) setState({ query: debounced, hits });
      })
      .catch(() => {
        loading = undefined;
        if (!stale) setState({ query: debounced, hits: [], failed: true });
      });
    return () => {
      stale = true;
    };
  }, [base, debounced]);

  const ready = query.trim() && state.query === query;
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button variant="outline" className="h-11 rounded-full px-4" aria-keyshortcuts="/" />
        }
      >
        <SearchIcon data-icon="inline-start" />
        <span className="max-sm:sr-only">Search</span>
      </DialogTrigger>
      <DialogContent className="top-4 flex max-h-[calc(100dvh-2rem)] translate-y-0 flex-col gap-3 overflow-hidden sm:max-w-xl">
        <DialogTitle className="pr-10 text-lg font-extrabold">Search the site</DialogTitle>
        <Input
          type="search"
          aria-label="Search the site"
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.currentTarget.value)}
          className="h-12 shrink-0"
        />
        <p role="status" className="text-muted-foreground">
          {!query.trim()
            ? "Type a faith, culture or topic."
            : !ready
              ? "Searching…"
              : state.failed
                ? "Search could not load. Try again."
                : state.hits.length
                  ? `${state.hits.length} results`
                  : "Nothing found."}
        </p>
        {ready && (
          <ul className="overflow-y-auto">
            {state.hits.map((hit) => (
              <li key={hit.url} className="border-t border-border">
                <a
                  href={hit.url}
                  onClick={() => setOpen(false)}
                  className="block py-3 hover:bg-accent"
                >
                  <strong className="block">{hit.title}</strong>
                  {/* Pagefind escapes the page text and adds only <mark> */}
                  <span
                    className="block text-sm text-muted-foreground"
                    dangerouslySetInnerHTML={{ __html: hit.excerpt }}
                  />
                </a>
              </li>
            ))}
          </ul>
        )}
      </DialogContent>
    </Dialog>
  );
}
