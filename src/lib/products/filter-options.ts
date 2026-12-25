import { CATEGORY_LABELS, CATEGORY_ORDER, LEVELS, PLATFORM_FAMILY_LABELS } from "@/lib/labels";
import type { CatalogEntry, PlatformFamily, ProductType, TargetLevel } from "@/types/product";

export type FilterOption<T extends string = string> = { value: T; label: string };

export type FilterOptions = {
  types: FilterOption<ProductType>[];
  brands: FilterOption[];
  platforms: FilterOption<PlatformFamily>[];
  levels: FilterOption<TargetLevel>[];
  /** Menor e maior preço do catálogo. Null quando nenhum produto tem preço. */
  price: { lowest: number; highest: number } | null;
};

/** Opções dos filtros: só tipos, marcas e níveis que têm algum produto. */
export function toFilterOptions(catalog: CatalogEntry[]): FilterOptions {
  const types = new Set(catalog.map((entry) => entry.productType));
  const levels = new Set(catalog.map((entry) => entry.level));
  const brands = [...new Set(catalog.map((entry) => entry.brand).filter(Boolean))].sort((a, b) => a.localeCompare(b, "pt-BR"));

  const prices = catalog.flatMap((entry) => entry.price ?? []);

  return {
    types: CATEGORY_ORDER.filter((type) => types.has(type)).map((value) => ({ value, label: CATEGORY_LABELS[value] })),
    brands: brands.map((value) => ({ value, label: value })),
    platforms: (Object.keys(PLATFORM_FAMILY_LABELS) as PlatformFamily[]).map((value) => ({ value, label: PLATFORM_FAMILY_LABELS[value] })),
    levels: (Object.keys(LEVELS) as TargetLevel[])
      .filter((level) => levels.has(level))
      .map((value) => ({ value, label: LEVELS[value].label })),
    price: prices.length > 0 ? { lowest: Math.floor(Math.min(...prices)), highest: Math.ceil(Math.max(...prices)) } : null,
  };
}
