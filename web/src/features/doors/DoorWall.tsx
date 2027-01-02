import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import type { Faith } from "@/lib/faiths";

const door =
  "group flex cursor-pointer flex-col gap-2 text-center text-sm font-semibold font-heading";
const arch = "grid aspect-[3/4.3] place-items-center rounded-t-full rounded-b-md";
const swing =
  "origin-left transition-transform duration-300 ease-out group-hover:[transform:perspective(500px)_rotateY(18deg)] motion-reduce:transition-none";

export function DoorWall({
  faiths,
  base,
  compareUrl,
}: {
  faiths: Faith[];
  base: string;
  compareUrl: string;
}) {
  return (
    <ul className="grid grid-cols-3 gap-x-3 gap-y-4 md:grid-cols-6">
      {faiths.map((f) => (
        <li key={f.slug}>
          <Dialog>
            <DialogTrigger render={<button type="button" className={`${door} w-full`} />}>
              <span className={`${arch} ${swing} thread-${f.slug}`}>
                <span className="badge" dangerouslySetInnerHTML={{ __html: f.icon }} />
              </span>
              {f.name}
            </DialogTrigger>
            <DialogContent
              showCloseButton={false}
              className="max-h-[calc(100dvh-2rem)] gap-0 overflow-y-auto rounded-t-[11rem] rounded-b-2xl p-0 text-center text-base"
            >
              <div className={`grid h-36 place-items-center thread-${f.slug}`}>
                <span className="badge" dangerouslySetInnerHTML={{ __html: f.icon }} />
              </div>
              <div className="flex flex-col items-center gap-3 p-6">
                <DialogTitle className="font-heading text-2xl font-extrabold">{f.name}</DialogTitle>
                <DialogDescription className="text-base">People say: “{f.myth}”</DialogDescription>
                <p className="text-lg leading-snug font-semibold">{f.fact}</p>
                <Button
                  size="lg"
                  className="h-11 px-5"
                  render={<a href={`${base}${f.slug}.html`} />}
                >
                  Read about {f.name}
                </Button>
                <DialogClose render={<Button variant="link" className="h-11 text-link" />}>
                  Close
                </DialogClose>
              </div>
            </DialogContent>
          </Dialog>
        </li>
      ))}
      <li>
        <a href={compareUrl} className={door}>
          <span className={`${arch} ${swing} thread-compare`}>
            <span className="badge text-2xl font-extrabold">?</span>
          </span>
          Compare two
        </a>
      </li>
    </ul>
  );
}
