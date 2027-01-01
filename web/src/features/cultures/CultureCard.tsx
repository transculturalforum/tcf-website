import { ChevronDown, Users } from "@/components/icons";
import type { Culture } from "@/lib/cultures";
import { CompareBox } from "./CompareBox";
import { flagsFor } from "./flags";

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

export type FaithIcons = Record<string, { name: string; icon: string }>;

/** A photo, the flags, and a few symbols; everything else waits behind "Read more". */
export function CultureCard({
  culture: c,
  hidden,
  faithIcons,
}: {
  culture: Culture;
  hidden: boolean;
  faithIcons: FaithIcons;
}) {
  const population = c.facts.find((f) => f.key === "population");
  const photo = c.gallery.find((g) => g.src);
  return (
    <article
      id={`culture-${c.id}`}
      hidden={hidden}
      className="group/card flex scroll-mt-4 flex-col overflow-hidden rounded-2xl bg-card text-card-foreground ring-1 ring-border has-[details[open]]:col-span-full [&[hidden]]:hidden"
    >
      {photo && (
        <img
          src={photo.src}
          alt=""
          loading="lazy"
          className="aspect-[16/10] w-full object-cover object-[50%_30%] group-has-[details[open]]/card:aspect-[3/1]"
        />
      )}
      <div className="flex flex-1 flex-col gap-3 p-4">
        <ul className="flex flex-wrap gap-1.5">
          {flagsFor(c.id).map((flag) => (
            <li key={flag.name}>
              <img
                src={flag.src}
                alt={flag.name}
                title={flag.name}
                width={32}
                height={24}
                loading="lazy"
                className="rounded-sm ring-1 ring-border"
              />
            </li>
          ))}
        </ul>
        <div>
          <h2 className="text-xl">{c.name}</h2>
          <p className="text-sm text-muted-foreground">{c.tag}</p>
        </div>
        <div className="flex flex-col gap-2 text-sm font-semibold">
          {population && (
            <p className="flex items-center gap-1.5">
              <Users aria-hidden="true" className="size-4 text-link" />
              <span className="sr-only">{population.label}: </span>
              {/* the short figure; "Read more" has the whole note */}
              <span
                dangerouslySetInnerHTML={{
                  __html: population.html.replace(/\s*\(.*\)|, plus.*| on the peninsula/g, ""),
                }}
              />
            </p>
          )}
          <ul className="flex gap-2">
            {c.faiths.map(
              (key) =>
                faithIcons[key] && (
                  <li key={key} title={faithIcons[key].name}>
                    <span
                      className="block size-4 text-link *:size-full"
                      dangerouslySetInnerHTML={{ __html: faithIcons[key].icon }}
                    />
                    <span className="sr-only">{faithIcons[key].name}</span>
                  </li>
                ),
            )}
          </ul>
        </div>
        <details className="group mt-auto">
          <summary
            data-pagefind-ignore
            className="flex min-h-11 cursor-pointer list-none items-center gap-1 font-semibold text-link"
          >
            <ChevronDown aria-hidden="true" className="size-4 group-open:rotate-180" />
            <span className="group-open:hidden">Read more</span>
            <span className="hidden group-open:inline">Show less</span>
            <span className="sr-only"> about {c.name}</span>
          </summary>
          <Facts facts={c.facts} />
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {c.sections.map((s) => (
              <section key={s.topic}>
                <h3 className="mb-1 text-lg">{s.title}</h3>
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
        <div className="border-t border-border">
          <CompareBox id={c.id} name={c.name} />
        </div>
      </div>
    </article>
  );
}
