import { PLATFORM_LABELS } from "@/lib/products/spec-labels";
import { params, routes } from "@/lib/routes";
import type { Platform } from "@/types/product";
import type { SetupCardData, SetupFilters } from "@/types/setup";

/** Faixas de orçamento, em reais. Para mudar, basta editar esta lista. */
const BUDGETS = [3_000, 6_000, 10_000];

const PLATFORM_SLUGS: Record<Platform, string> = {
  Pc: "pc",
  Ps5: "ps5",
  Ps4: "ps4",
  Ps3: "ps3",
  XboxSeries: "xbox-series",
  XboxOne: "xbox-one",
};
const PLATFORMS = Object.keys(PLATFORM_SLUGS) as Platform[];

export const NO_FILTERS: SetupFilters = { budget: null, platform: null };

/** Lê os filtros da URL. Valores que não existem são ignorados. */
export function parseSetupFilters(query: Record<string, string | string[] | undefined>): SetupFilters {
  const first = (key: string) => [query[key]].flat()[0];

  return {
    budget: BUDGETS.find((budget) => String(budget) === first(params.budget)) ?? null,
    platform: PLATFORMS.find((platform) => PLATFORM_SLUGS[platform] === first(params.platform)) ?? null,
  };
}

/** Endereço da página de setups com os filtros (ex.: `/setups?orcamento=3000&plataforma=ps5`). */
export function setupsHref({ budget, platform }: SetupFilters): string {
  const query = new URLSearchParams({
    ...(budget && { [params.budget]: String(budget) }),
    ...(platform && { [params.platform]: PLATFORM_SLUGS[platform] }),
  });
  return query.size > 0 ? `${routes.setups}?${query}` : routes.setups;
}

/** Setups que atendem aos filtros. Com orçamento, o mais completo que cabe nele vem primeiro. */
export function filterSetups(setups: SetupCardData[], { budget, platform }: SetupFilters): SetupCardData[] {
  const matches = setups.filter(
    (setup) => (!budget || (setup.total !== null && setup.total <= budget)) && (!platform || setup.platforms.includes(platform)),
  );
  return budget ? matches.toSorted((a, b) => (b.total ?? 0) - (a.total ?? 0)) : matches;
}

/** Ex.: "Até R$ 3 mil". */
export const budgetLabel = (budget: number) => `Até R$ ${budget / 1000} mil`;

/** Ex.: "Setups até R$ 3 mil para PS5". */
export function setupsTitle({ budget, platform }: SetupFilters): string {
  return ["Setups", budget ? budgetLabel(budget).replace("Até", "até") : !platform && "prontos", platform && `para ${PLATFORM_LABELS[platform]}`]
    .filter(Boolean)
    .join(" ");
}

export type SetupOption = { label: string; filters: SetupFilters };

/** Orçamentos e plataformas que têm algum setup, para não oferecer um filtro vazio. */
export function setupOptions(setups: SetupCardData[]): { budgets: SetupOption[]; platforms: SetupOption[] } {
  const hasAny = (option: SetupOption) => filterSetups(setups, option.filters).length > 0;

  return {
    budgets: BUDGETS.map((budget) => ({ label: budgetLabel(budget), filters: { budget, platform: null } })).filter(hasAny),
    platforms: PLATFORMS.map((platform) => ({ label: PLATFORM_LABELS[platform], filters: { budget: null, platform } })).filter(hasAny),
  };
}
