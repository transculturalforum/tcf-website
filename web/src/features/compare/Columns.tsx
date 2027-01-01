import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { Button } from "@/components/ui/button";

/** Two columns as one grid, a row per section. On phones the first column comes first, whole. */
export function Columns({
  heads,
  rows,
  shorten = false,
}: {
  heads: [string, string];
  rows: [string, string][];
  /** On wide screens, fold a side that is much longer than its neighbour. */
  shorten?: boolean;
}) {
  return (
    <div className="grid gap-x-4 md:grid-cols-2">
      {[heads, ...rows].map((row, r) => (
        <Pair
          key={r + row.join("")}
          row={row}
          order={r}
          total={rows.length + 1}
          shorten={shorten && r > 0}
        />
      ))}
    </div>
  );
}

function Pair({
  row,
  order,
  total,
  shorten,
}: {
  row: [string, string];
  order: number;
  total: number;
  shorten: boolean;
}) {
  const refs = [useRef<HTMLDivElement>(null), useRef<HTMLDivElement>(null)];
  const [fold, setFold] = useState<{ side: number; limit: number }>();
  const [open, setOpen] = useState(false);

  useLayoutEffect(() => {
    if (!shorten || !matchMedia("(min-width: 768px)").matches) return;
    const heights = refs.map((ref) => ref.current!.scrollHeight);
    const limit = Math.max(Math.min(...heights), 320);
    const tallest = Math.max(...heights);
    if (tallest - limit >= 220) setFold({ side: heights.indexOf(tallest), limit });
  }, []);

  return row.map((html, side) => {
    const folded = fold?.side === side && !open;
    return (
      <div
        key={side}
        style={{ "--o": side * total + order } as CSSProperties}
        className={`min-w-0 border-b border-border py-4 max-md:[order:var(--o)] ${html ? "" : "max-md:hidden"}`}
      >
        <div
          ref={refs[side]}
          className={`prose-tcf ${folded ? "overflow-hidden mask-b-from-60%" : ""}`}
          style={folded ? { maxHeight: fold.limit } : undefined}
          dangerouslySetInnerHTML={{ __html: html }}
        />
        {fold?.side === side && (
          <Button
            variant="link"
            className="h-9 p-0 text-link"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? "See less" : "See more"}
          </Button>
        )}
      </div>
    );
  });
}
