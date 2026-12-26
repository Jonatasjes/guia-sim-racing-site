import "server-only";

import { cacheLife } from "next/cache";

import { api } from "@/lib/api/client";
import { orNull } from "@/lib/api/or-null";
import type { ComparisonDetail } from "@/types/comparison";
import type { ComparisonCardData } from "@/types/home";

import { toComparisonCard } from "./card";
import { toComparisonDetail } from "./detail";

const PAGE_SIZE = 100;
// Teto de segurança para não percorrer a listagem sem fim.
const MAX_PAGES = 5;

async function loadComparisons(): Promise<ComparisonCardData[]> {
  "use cache";
  cacheLife("minutes");

  const comparisons: ComparisonCardData[] = [];

  for (let page = 1; page <= MAX_PAGES; page++) {
    const { data, response } = await api.GET("/api/v1/comparisons", { params: { query: { page, pageSize: PAGE_SIZE } } });
    if (!data) throw new Error(`A API respondeu ${response.status}`);

    comparisons.push(...(data.items ?? []).map(toComparisonCard));
    if (page * PAGE_SIZE >= (data.totalCount ?? 0)) break;
  }

  return comparisons;
}

async function loadComparison(slug: string): Promise<ComparisonDetail | "not-found"> {
  "use cache";
  cacheLife("minutes");

  const { data, response } = await api.GET("/api/v1/comparisons/slug/{slug}", { params: { path: { slug } } });
  if (response.status === 404) return "not-found";
  if (!data) throw new Error(`A API respondeu ${response.status}`);

  return toComparisonDetail(data);
}

/** Comparações publicadas, da alterada mais recentemente para a mais antiga. Null se a API não responder. */
export const getComparisons = () => orNull("getComparisons", loadComparisons);

/** Comparação pelo endereço dela. Null se a API não responder. */
export const getComparison = (slug: string) => orNull("getComparison", () => loadComparison(slug));

/** Outras comparações para continuar lendo: primeiro as do mesmo tipo de produto. */
export async function getOtherComparisons({ slug, products }: ComparisonDetail, count: number): Promise<ComparisonCardData[]> {
  const type = products[0]?.productType;
  const others = ((await getComparisons()) ?? []).filter((comparison) => comparison.slug !== slug);
  const isSameType = (comparison: ComparisonCardData) => comparison.products[0]?.productType === type;

  return [...others.filter(isSameType), ...others.filter((comparison) => !isSameType(comparison))].slice(0, count);
}
