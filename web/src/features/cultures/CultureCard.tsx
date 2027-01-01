import type { Culture } from "@/lib/cultures";
import { CompareBox } from "./CompareBox";

export function Facts({ facts }: { facts: Culture["facts"] }) {
  return (
    <dl className="grid gap-3 text-sm sm:grid-cols-2">
      {facts.map((f) => (
        <div key={f.key}>
          <dt className="font-semibold text-muted-foreground">{f.label}</dt>
          <dd
            className="[&_a]:text-link [&_a]:underline"
            dangerouslySetInnerHTML={{ __html: f.html }}
          />
        </div>
      ))}
    </dl>
  );
}

export function CultureCard({ culture: c, hidden }: { culture: Culture; hidden: boolean }) {
  return (
    <article
      id={`culture-${c.id}`}
      hidden={hidden}
      className="scroll-mt-4 rounded-2xl bg-card p-5 text-card-foreground ring-1 ring-border"
    >
      <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-2xl font-extrabold">{c.name}</h2>
          <p className="text-sm text-muted-foreground">{c.tag}</p>
        </div>
        <CompareBox id={c.id} name={c.name} />
      </div>
      <Facts facts={c.facts} />
      <details className="group mt-4">
        <summary
          data-pagefind-ignore
          className="min-h-11 cursor-pointer py-2 font-semibold text-link"
        >
          <span className="group-open:hidden">Read More</span>
          <span className="hidden group-open:inline">Show Less</span>
          <span className="sr-only"> about {c.name}</span>
        </summary>
        <div className="grid gap-5 md:grid-cols-2">
          {c.sections.map((s) => (
            <section key={s.topic}>
              <h3 className="mb-1 text-lg font-extrabold">{s.title}</h3>
              <div className="prose-tcf" dangerouslySetInnerHTML={{ __html: s.html }} />
            </section>
          ))}
        </div>
        <ul className="mt-5 grid gap-3 sm:grid-cols-3">
          {c.gallery.map((g) => (
            <li key={g.label} className="overflow-hidden rounded-xl bg-secondary">
              {g.src && (
                <img
                  src={g.src}
                  alt={g.alt}
                  title="Photo via Pexels"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
              )}
              <p className="p-3 text-sm">
                <span className="block font-semibold">{g.label}</span>
                <span className="text-muted-foreground">{g.caption}</span>
              </p>
            </li>
          ))}
        </ul>
      </details>
    </article>
  );
}
