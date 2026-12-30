import { FilterLink } from "@/components/molecules";
import { setupOptions, setupsHref } from "@/lib/setups/filters";
import type { SetupCardData, SetupFilters as Filters } from "@/types/setup";

/** Orçamento e plataforma, cada opção como um link. Trocar um filtro mantém o outro. */
export function SetupFilters({ setups, filters }: { setups: SetupCardData[]; filters: Filters }) {
  const { budgets, platforms } = setupOptions(setups);

  return (
    <div className="grid min-w-0 gap-3">
      <FilterRow
        label="Orçamento"
        options={[
          { label: "Qualquer valor", href: setupsHref({ ...filters, budget: null }), active: filters.budget === null },
          ...budgets.map(({ label, filters: { budget } }) => ({ label, href: setupsHref({ ...filters, budget }), active: filters.budget === budget })),
        ]}
      />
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

function FilterRow({ label, options }: { label: string; options: { label: string; href: string; active: boolean }[] }) {
  return (
    <nav aria-label={label} className="flex min-w-0 items-center gap-4 max-sm:flex-col max-sm:items-stretch max-sm:gap-1.5">
      <p className="w-24 shrink-0 text-sm font-semibold text-muted">{label}</p>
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
  );
}
