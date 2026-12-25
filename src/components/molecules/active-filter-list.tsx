import { X } from "lucide-react";
import Link from "next/link";

import type { ActiveFilter } from "@/lib/products/filters";

/** Filtros ligados. Cada um é um link para a mesma listagem sem ele. */
export function ActiveFilterList({ filters, clearHref }: { filters: ActiveFilter[]; clearHref: string }) {
  if (filters.length === 0) return null;

  return (
    <ul aria-label="Filtros ligados" className="mb-4 flex flex-wrap items-center gap-2">
      {filters.map((filter) => (
        <li key={filter.key}>
          <Link
            href={filter.href}
            scroll={false}
            className="flex min-h-9 items-center gap-1.5 rounded-lg border border-line bg-surface px-3 text-sm hover:border-brand max-sm:min-h-11"
          >
            <span className="sr-only">Remover filtro: </span>
            {filter.label}
            <X aria-hidden className="size-4 shrink-0 text-muted" />
          </Link>
        </li>
      ))}
      <li>
        <Link href={clearHref} scroll={false} className="flex min-h-9 items-center px-2 text-sm font-semibold text-brand-text hover:underline max-sm:min-h-11">
          Limpar filtros
        </Link>
      </li>
    </ul>
  );
}
