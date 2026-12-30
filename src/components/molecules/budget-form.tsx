"use client";

import { useRouter } from "next/navigation";
import type { FormEvent } from "react";

import { Button, NumberField } from "@/components/atoms";
import { parsePriceRange } from "@/lib/products/filters";
import { params } from "@/lib/routes";
import { setupsHref } from "@/lib/setups/filters";
import type { SetupFilters } from "@/types/setup";

/** Orçamento "de" e "até", digitado. Um dos dois pode ficar vazio. */
export function BudgetForm({ filters }: { filters: SetupFilters }) {
  const router = useRouter();
  const { min, max } = filters.budget;

  function apply(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const budget = parsePriceRange(String(data.get(params.minPrice)), String(data.get(params.maxPrice)));

    router.push(setupsHref({ ...filters, budget }), { scroll: false });
  }

  return (
    // A chave recria os campos quando o orçamento muda por fora (ex.: "Até R$ 3 mil").
    <form
      key={`${min}-${max}`}
      onSubmit={apply}
      role="group"
      aria-label="Orçamento de um valor até outro"
      className="flex min-w-0 items-center gap-2 max-sm:w-full"
    >
      <NumberField
        label="De"
        name={params.minPrice}
        defaultValue={min ?? ""}
        placeholder="R$ 5.000"
        className="w-32 !flex items-center gap-2 !text-sm max-sm:w-auto max-sm:flex-1"
      />
      <NumberField
        label="até"
        name={params.maxPrice}
        defaultValue={max ?? ""}
        placeholder="R$ 10.000"
        className="w-36 !flex items-center gap-2 !text-sm max-sm:w-auto max-sm:flex-1"
      />
      <Button type="submit" variant="secondary" className="max-sm:px-3">
        Aplicar
      </Button>
    </form>
  );
}
