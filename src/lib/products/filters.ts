import { formatWholePrice } from "@/lib/format";
import { CATEGORY_LABELS, CATEGORY_SLUGS, LEVELS, PLATFORM_FAMILY_LABELS } from "@/lib/labels";
import { params, routes } from "@/lib/routes";
import type { PlatformFamily, PriceRange, ProductFilters, ProductType, TargetLevel } from "@/types/product";

// Mesmo limite da API.
export const SEARCH_MAX_LENGTH = 100;

export const ANY_PRICE: PriceRange = { min: null, max: null };

export const EMPTY_FILTERS: ProductFilters = {
  search: "",
  types: [],
  brands: [],
  platforms: [],
  levels: [],
  price: ANY_PRICE,
  compatibleWith: null,
};

const HIGHEST_PRICE = 999_999;

type SearchParams = Record<string, string | string[] | undefined>;

const PRODUCT_TYPES = Object.keys(CATEGORY_SLUGS) as ProductType[];
const TARGET_LEVELS = Object.keys(LEVELS) as TargetLevel[];
const PLATFORM_FAMILIES = Object.keys(PLATFORM_FAMILY_LABELS) as PlatformFamily[];

/** Reais inteiros de um texto digitado ("3000", "3.000", "R$ 3.000,00"). Null se não tiver valor. */
function parsePrice(text: string): number | null {
  const [reais] = text.split(",");
  const value = Number(reais.replace(/\D/g, ""));
  return value > 0 ? Math.min(value, HIGHEST_PRICE) : null;
}

/** Faixa a partir dos textos digitados. Se vierem trocados, põe o menor primeiro. */
export function parsePriceRange(minText: string, maxText: string): PriceRange {
  const min = parsePrice(minText);
  const max = parsePrice(maxText);
  return min && max && min > max ? { min: max, max: min } : { min, max };
}

/** Lê os filtros da URL. Valores que não existem são ignorados. */
export function parseFilters(query: SearchParams): ProductFilters {
  const all = (key: string) => [...new Set([query[key] ?? []].flat().map((value) => value.trim()))].filter(Boolean);
  const first = (key: string) => all(key)[0];

  return {
    search: (first(params.search) ?? "").slice(0, SEARCH_MAX_LENGTH),
    types: PRODUCT_TYPES.filter((type) => all(params.type).includes(CATEGORY_SLUGS[type])),
    brands: all(params.brand),
    platforms: PLATFORM_FAMILIES.filter((family) => all(params.platform).includes(family)),
    levels: TARGET_LEVELS.filter((level) => all(params.level).includes(LEVELS[level].slug)),
    price: parsePriceRange(first(params.minPrice) ?? "", first(params.maxPrice) ?? ""),
    compatibleWith: first(params.compatibleWith) ?? null,
  };
}

/** Página da URL, começando em 1. */
export function parsePage(query: SearchParams): number {
  const page = Number([query[params.page]].flat()[0]);
  return Number.isInteger(page) && page > 0 ? page : 1;
}

/** Os filtros como parâmetros, na ordem em que vão para a URL. */
export const toParams = (filters: Partial<ProductFilters>): [string, string][] => [
  ...(filters.search ? [[params.search, filters.search] as [string, string]] : []),
  ...(filters.types ?? []).map((type): [string, string] => [params.type, CATEGORY_SLUGS[type]]),
  ...(filters.brands ?? []).map((brand): [string, string] => [params.brand, brand]),
  ...(filters.platforms ?? []).map((platform): [string, string] => [params.platform, platform]),
  ...(filters.levels ?? []).map((level): [string, string] => [params.level, LEVELS[level].slug]),
  ...(filters.price?.min ? [[params.minPrice, String(filters.price.min)] as [string, string]] : []),
  ...(filters.price?.max ? [[params.maxPrice, String(filters.price.max)] as [string, string]] : []),
  ...(filters.compatibleWith ? [[params.compatibleWith, filters.compatibleWith] as [string, string]] : []),
];

/** Endereço da listagem com os filtros (ex.: `/produtos?tipo=bases&marca=Moza`). */
export function productsHref(filters: Partial<ProductFilters> = {}, page = 1): string {
  const query = new URLSearchParams([...toParams(filters), ...(page > 1 ? [[params.page, String(page)]] : [])]);
  return query.size > 0 ? `${routes.products}?${query}` : routes.products;
}

/** Marca ou desmarca um valor da lista. */
export const toggle = <T>(values: T[], value: T): T[] =>
  values.includes(value) ? values.filter((current) => current !== value) : [...values, value];

function priceLabel({ min, max }: PriceRange): string {
  if (min && max) return `De ${formatWholePrice(min)} a ${formatWholePrice(max)}`;
  return min ? `A partir de ${formatWholePrice(min)}` : `Até ${formatWholePrice(max ?? 0)}`;
}

export type ActiveFilter = { key: string; label: string; href: string };

/** Cada filtro ligado, com o endereço da listagem sem ele. A busca fica de fora: ela já aparece no campo. */
export function activeFilters(filters: ProductFilters, compatibleName: string | null): ActiveFilter[] {
  const without = (change: Partial<ProductFilters>) => productsHref({ ...filters, ...change });

  return [
    ...(filters.compatibleWith
      ? [{ key: "compativel", label: `Compatível com ${compatibleName ?? filters.compatibleWith}`, href: without({ compatibleWith: null }) }]
      : []),
    ...filters.types.map((type) => ({ key: type, label: CATEGORY_LABELS[type], href: without({ types: toggle(filters.types, type) }) })),
    ...filters.brands.map((brand) => ({ key: `marca-${brand}`, label: brand, href: without({ brands: toggle(filters.brands, brand) }) })),
    ...filters.platforms.map((platform) => ({
      key: platform,
      label: PLATFORM_FAMILY_LABELS[platform],
      href: without({ platforms: toggle(filters.platforms, platform) }),
    })),
    ...filters.levels.map((level) => ({ key: level, label: LEVELS[level].label, href: without({ levels: toggle(filters.levels, level) }) })),
    ...(filters.price.min || filters.price.max ? [{ key: "preco", label: priceLabel(filters.price), href: without({ price: ANY_PRICE }) }] : []),
  ];
}

/** Título da listagem: a categoria, quando é uma só, ou a busca. */
export function listingTitle(filters: ProductFilters): string {
  const [type, ...others] = filters.types;
  const category = type && others.length === 0 ? CATEGORY_LABELS[type] : "Produtos";

  return filters.search ? `${category}: “${filters.search}”` : category;
}
