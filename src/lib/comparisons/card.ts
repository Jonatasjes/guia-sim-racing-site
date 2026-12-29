import { toProductPhoto } from "@/lib/products/card";
import type { ApiComparisonSummary, ComparisonCardData } from "@/types/home";

/** Comparação da API no formato dos cards. */
export const toComparisonCard = (item: ApiComparisonSummary): ComparisonCardData => ({
  slug: item.slug ?? "",
  title: item.title ?? "",
  summary: item.summary ?? null,
  updatedAt: item.updatedAt ?? "",
  products: (item.products ?? []).map(toProductPhoto),
});
