import { Checkbox } from "@/components/atoms";
import type { FilterOption } from "@/lib/products/filter-options";

type FilterGroupProps<T extends string> = {
  title: string;
  options: FilterOption<T>[];
  selected: T[];
  onToggle: (value: T) => void;
};

/** Um filtro com várias opções. Some quando não há o que escolher. */
export function FilterGroup<T extends string>({ title, options, selected, onToggle }: FilterGroupProps<T>) {
  if (options.length < 2 && selected.length === 0) return null;

  return (
    <fieldset className="border-t border-line py-4 first:border-t-0 first:pt-0">
      <legend className="float-left mb-1.5 w-full font-semibold">{title}</legend>
      {/* A altura corta uma linha ao meio de propósito, para mostrar que a lista continua. */}
      <div className="clear-both overflow-y-auto lg:max-h-[306px]">
        {options.map((option) => (
          <Checkbox key={option.value} label={option.label} checked={selected.includes(option.value)} onChange={() => onToggle(option.value)} />
        ))}
      </div>
    </fieldset>
  );
}
