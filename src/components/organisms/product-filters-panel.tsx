"use client";

import { SlidersHorizontal, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useOptimistic, useRef, useTransition } from "react";

import { Button, Heading, IconButton } from "@/components/atoms";
import { FilterGroup, PriceRangeField } from "@/components/molecules";
import { formatCount } from "@/lib/format";
import type { FilterOptions } from "@/lib/products/filter-options";
import { productsHref, toggle } from "@/lib/products/filters";
import type { ProductFilters } from "@/types/product";

type ProductFiltersPanelProps = {
  filters: ProductFilters;
  options: FilterOptions;
  totalCount: number;
  /** Quantos filtros estão ligados, para o botão do celular. */
  activeCount: number;
};

/** Filtros da listagem: coluna fixa em telas grandes, janela no celular. Cada mudança já vai para a URL. */
export function ProductFiltersPanel({ filters, options, totalCount, activeCount }: ProductFiltersPanelProps) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [pending, startTransition] = useTransition();
  // Marca na hora, sem esperar o servidor; e dá para marcar vários em sequência.
  const [current, setCurrent] = useOptimistic(filters);

  function change(update: Partial<ProductFilters>) {
    const next = { ...current, ...update };

    startTransition(() => {
      setCurrent(next);
      router.push(productsHref(next), { scroll: false });
    });
  }

  const groups = (
    <>
      <FilterGroup title="Categoria" options={options.types} selected={current.types} onToggle={(value) => change({ types: toggle(current.types, value) })} />
      <PriceRangeField value={current.price} bounds={options.price} onChange={(price) => change({ price })} />
      <FilterGroup title="Plataforma" options={options.platforms} selected={current.platforms} onToggle={(value) => change({ platforms: toggle(current.platforms, value) })} />
      <FilterGroup title="Nível" options={options.levels} selected={current.levels} onToggle={(value) => change({ levels: toggle(current.levels, value) })} />
      <FilterGroup title="Marca" options={options.brands} selected={current.brands} onToggle={(value) => change({ brands: toggle(current.brands, value) })} />
    </>
  );

  return (
    <>
      <aside aria-label="Filtros" className="self-start rounded-xl border border-line bg-surface p-4 max-lg:hidden">
        {groups}
      </aside>
      <Button variant="secondary" className="w-full lg:hidden" onClick={() => dialogRef.current?.showModal()}>
        <SlidersHorizontal aria-hidden strokeWidth={1.75} />
        Filtros{activeCount > 0 && ` (${activeCount})`}
      </Button>
      <dialog
        ref={dialogRef}
        aria-label="Filtros"
        onClick={(event) => event.target === dialogRef.current && dialogRef.current.close()}
        className="ml-auto mr-0 h-dvh max-h-none w-[min(360px,calc(100%-40px))] bg-surface text-foreground backdrop:bg-black/50 lg:hidden"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-line py-2.5 pl-4 pr-2.5">
            <Heading level={2}>Filtros</Heading>
            <IconButton label="Fechar filtros" onClick={() => dialogRef.current?.close()}>
              <X aria-hidden strokeWidth={1.75} />
            </IconButton>
          </div>
          <div className="flex-1 overflow-y-auto p-4">{groups}</div>
          <div className="border-t border-line p-4">
            <Button className="w-full" onClick={() => dialogRef.current?.close()}>
              {pending ? "Atualizando…" : `Ver ${formatCount(totalCount, "produto", "produtos")}`}
            </Button>
          </div>
        </div>
      </dialog>
    </>
  );
}
