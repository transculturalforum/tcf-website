import { useSelector } from "@tanstack/react-store";
import { compareStore, setCompare } from "./compareStore";

export function CompareBox({ id, name }: { id: string; name: string }) {
  const checked = useSelector(compareStore, (s) => s.ids.includes(id));
  return (
    <label className="flex min-h-11 cursor-pointer items-center gap-2 text-sm font-semibold">
      <input
        type="checkbox"
        className="size-5 accent-primary"
        checked={checked}
        onChange={(e) => setCompare(id, e.currentTarget.checked)}
      />
      Compare<span className="sr-only"> {name}</span>
    </label>
  );
}
