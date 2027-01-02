import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";

export function Picker({
  label,
  placeholder,
  value,
  options,
  onChange,
}: {
  label: string;
  placeholder: string;
  value: string;
  options: { value: string; label: string }[];
  onChange: (value: string) => void;
}) {
  return (
    <label className="flex flex-col gap-1 text-sm font-semibold">
      {label}
      <NativeSelect
        className="w-full"
        value={value}
        onChange={(e) => onChange(e.currentTarget.value)}
      >
        <NativeSelectOption value="">{placeholder}</NativeSelectOption>
        {options.map((o) => (
          <NativeSelectOption key={o.value} value={o.value}>
            {o.label}
          </NativeSelectOption>
        ))}
      </NativeSelect>
    </label>
  );
}

/** Scroll to the results the first time they appear. */
export const reveal = (el: HTMLElement | null) => {
  if (!el) return;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" });
};
