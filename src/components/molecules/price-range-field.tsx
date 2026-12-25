import type { FormEvent } from "react";

import { Button, NumberField } from "@/components/atoms";
import { formatWholePrice } from "@/lib/format";
import { parsePriceRange } from "@/lib/products/filters";
import type { PriceRange } from "@/types/product";

type PriceRangeFieldProps = {
  value: PriceRange;
  /** Menor e maior preço do catálogo, como dica nos campos. Sem eles não há preço para filtrar. */
  bounds: { lowest: number; highest: number } | null;
  onChange: (value: PriceRange) => void;
};

/** Faixa de preço digitada. Só vale ao aplicar, para a lista não mudar a cada número. */
export function PriceRangeField({ value, bounds, onChange }: PriceRangeFieldProps) {
  if (!bounds && !value.min && !value.max) return null;

  function apply(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const { min, max } = event.currentTarget.elements as typeof event.currentTarget.elements & Record<"min" | "max", HTMLInputElement>;
    const range = parsePriceRange(min.value, max.value);

    // Mostra o que foi entendido (ex.: valores trocados), mesmo quando a faixa continua a mesma.
    min.value = String(range.min ?? "");
    max.value = String(range.max ?? "");
    onChange(range);
  }

  return (
    // A chave recria os campos quando a faixa muda por fora (ex.: "Limpar filtros").
    <form key={`${value.min}-${value.max}`} onSubmit={apply} className="border-t border-line py-4 first:border-t-0 first:pt-0">
      <fieldset>
        <legend className="mb-2.5 font-semibold">Preço à vista</legend>
        <div className="grid grid-cols-2 gap-2">
          <NumberField label="Mínimo" name="min" defaultValue={value.min ?? ""} placeholder={bounds ? formatWholePrice(bounds.lowest) : undefined} />
          <NumberField label="Máximo" name="max" defaultValue={value.max ?? ""} placeholder={bounds ? formatWholePrice(bounds.highest) : undefined} />
        </div>
        <Button type="submit" variant="secondary" className="mt-2.5 w-full">
          Aplicar preço
        </Button>
        <p className="mt-2 text-xs text-muted">Com uma faixa, só aparecem produtos com preço.</p>
      </fieldset>
    </form>
  );
}
