import { formatWholePrice } from "@/lib/format";
import { ANY_PRICE, parsePriceRange } from "@/lib/products/filters";
import { PLATFORM_LABELS } from "@/lib/products/spec-labels";
import { params, routes } from "@/lib/routes";
import type { Platform, PriceRange } from "@/types/product";
import type { SetupCardData, SetupFilters } from "@/types/setup";

/** Orçamentos prontos ("até"), em reais. Para mudar, basta editar esta lista. */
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

/** Lê os filtros da URL. Valores que não existem são ignorados. */
export function parseSetupFilters(query: Record<string, string | string[] | undefined>): SetupFilters {
  const first = (key: string) => [query[key]].flat()[0];

  const preset = BUDGETS.find((budget) => String(budget) === first(params.budget));

  return {
    budget: preset ? { min: null, max: preset } : parsePriceRange(first(params.minPrice) ?? "", first(params.maxPrice) ?? ""),
    platform: PLATFORMS.find((platform) => PLATFORM_SLUGS[platform] === first(params.platform)) ?? null,
  };
}

const hasBudget = ({ min, max }: PriceRange) => Boolean(min || max);

/** Se é um dos orçamentos prontos, e não uma faixa digitada. */
const isPreset = ({ min, max }: PriceRange) => !min && max !== null && BUDGETS.includes(max);

/**
 * Se a página deve aparecer no Google: a lista inteira, um orçamento pronto ou uma plataforma. Faixas digitadas e
 * filtros juntos repetiriam as mesmas páginas.
 */
export const isIndexable = ({ budget, platform }: SetupFilters) => !hasBudget(budget) || (isPreset(budget) && !platform);

/**
 * Endereço da página de setups com os filtros (ex.: `/setups?orcamento=3000&plataforma=ps5` ou, com uma faixa
 * digitada, `/setups?precomin=5000&precomax=10000`).
 */
export function setupsHref({ budget, platform }: SetupFilters): string {
  const query = new URLSearchParams({
    ...(isPreset(budget)
      ? { [params.budget]: String(budget.max) }
      : { ...(budget.min && { [params.minPrice]: String(budget.min) }), ...(budget.max && { [params.maxPrice]: String(budget.max) }) }),
    ...(platform && { [params.platform]: PLATFORM_SLUGS[platform] }),
  });
  return query.size > 0 ? `${routes.setups}?${query}` : routes.setups;
}

/** Setups que atendem aos filtros. Com um valor máximo, o mais completo que cabe nele vem primeiro. */
export function filterSetups(setups: SetupCardData[], { budget, platform }: SetupFilters): SetupCardData[] {
  const fits = ({ total }: SetupCardData) => !hasBudget(budget) || (total !== null && total >= (budget.min ?? 0) && total <= (budget.max ?? Infinity));
  const matches = setups.filter((setup) => fits(setup) && (!platform || setup.platforms.includes(platform)));

  return budget.max ? matches.toSorted((a, b) => (b.total ?? 0) - (a.total ?? 0)) : matches;
}

/** Ex.: "até R$ 3 mil" ou "de R$ 5.000 a R$ 10.000". */
function budgetText(budget: PriceRange): string {
  const { min, max } = budget;
  if (isPreset(budget)) return `até R$ ${(max ?? 0) / 1000} mil`;
  if (min && max) return `de ${formatWholePrice(min)} a ${formatWholePrice(max)}`;
  return min ? `a partir de ${formatWholePrice(min)}` : `até ${formatWholePrice(max ?? 0)}`;
}

/** Ex.: "Setups até R$ 3 mil para PS5". */
export function setupsTitle({ budget, platform }: SetupFilters): string {
  return ["Setups", hasBudget(budget) ? budgetText(budget) : !platform && "prontos", platform && `para ${PLATFORM_LABELS[platform]}`]
    .filter(Boolean)
    .join(" ");
}

export type SetupOption = { label: string; filters: SetupFilters };

/** Orçamentos e plataformas que têm algum setup, para não oferecer um filtro vazio. */
export function setupOptions(setups: SetupCardData[]): { budgets: SetupOption[]; platforms: SetupOption[] } {
  const hasAny = (option: SetupOption) => filterSetups(setups, option.filters).length > 0;

  return {
    budgets: BUDGETS.map((max) => {
      const budget = { min: null, max };
      return { label: budgetText(budget).replace("até", "Até"), filters: { budget, platform: null } };
    }).filter(hasAny),
    platforms: PLATFORMS.map((platform) => ({ label: PLATFORM_LABELS[platform], filters: { budget: ANY_PRICE, platform } })).filter(hasAny),
  };
}
