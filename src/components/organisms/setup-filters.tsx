import type { ReactNode } from "react";

import { BudgetForm, FilterLink } from "@/components/molecules";
import { ANY_PRICE } from "@/lib/products/filters";
import { setupOptions, setupsHref } from "@/lib/setups/filters";
import type { SetupCardData, SetupFilters as Filters } from "@/types/setup";

/** Orçamento (pronto ou digitado) e plataforma. As opções são links. Trocar um filtro mantém o outro. */
export function SetupFilters({ setups, filters }: { setups: SetupCardData[]; filters: Filters }) {
  const { budgets, platforms } = setupOptions(setups);
  const { min, max } = filters.budget;

  return (
    <div className="grid min-w-0 gap-3">
      <FilterRow
        label="Orçamento"
        options={[
          { label: "Qualquer valor", href: setupsHref({ ...filters, budget: ANY_PRICE }), active: !min && !max },
          ...budgets.map(({ label, filters: { budget } }) => ({
            label,
            href: setupsHref({ ...filters, budget }),
            active: !min && max === budget.max,
          })),
        ]}
      >
        <BudgetForm filters={filters} />
      </FilterRow>
      <FilterRow
        label="Funciona em"
        options={[
          { label: "Todas", href: setupsHref({ ...filters, platform: null }), active: filters.platform === null },
          ...platforms.map(({ label, filters: { platform } }) => ({
            label,
            href: setupsHref({ ...filters, platform }),
            active: filters.platform === platform,
          })),
        ]}
      />
    </div>
  );
}

type FilterRowProps = {
  label: string;
  options: { label: string; href: string; active: boolean }[];
  /** Depois das opções; em telas menores, vai para a linha de baixo. */
  children?: ReactNode;
};

function FilterRow({ label, options, children }: FilterRowProps) {
  return (
    <div className="flex min-w-0 items-center gap-4 max-sm:flex-col max-sm:items-stretch max-sm:gap-1.5">
      <p className="w-24 shrink-0 text-sm font-semibold text-muted">{label}</p>
      <div className="flex min-w-0 flex-wrap items-center gap-x-5 gap-y-2.5">
        <nav aria-label={label} className="min-w-0 max-sm:w-full">
          <ul className="scroll-row flex min-w-0 gap-2 max-sm:-mx-4 max-sm:px-4">
            {options.map((option) => (
              <li key={option.label} className="shrink-0">
                <FilterLink href={option.href} active={option.active}>
                  {option.label}
                </FilterLink>
              </li>
            ))}
          </ul>
        </nav>
        {children}
      </div>
    </div>
  );
}
