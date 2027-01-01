import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import type { CulturesPage } from "@/lib/cultures";

/** A quote that changes every 12 seconds. It stays still for readers who ask for less motion. */
export function Spotlight({ title, note, quotes }: CulturesPage["spotlight"]) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  useEffect(() => setPlaying(!matchMedia("(prefers-reduced-motion: reduce)").matches), []);
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % quotes.length), 12000);
    return () => clearInterval(timer);
  }, [playing, quotes.length]);
  const { quote, author } = quotes[index]!;
  return (
    <div className="rounded-2xl bg-secondary p-5">
      <h2 className="mb-2 text-xl font-extrabold">{title}</h2>
      <blockquote>
        <p className="text-lg italic">{quote}</p>
        <footer className="mt-1 font-semibold">{author}</footer>
      </blockquote>
      <p className="mt-3 text-sm text-muted-foreground">{note}</p>
      <Button variant="link" className="h-9 p-0 text-link" onClick={() => setPlaying((p) => !p)}>
        {playing ? "Pause quotes" : "Play quotes"}
      </Button>
    </div>
  );
}
