import "server-only";

import { cacheLife } from "next/cache";

import { api } from "@/lib/api/client";
import { orNull } from "@/lib/api/or-null";
import { toComparisonCard } from "@/lib/comparisons/card";
import type { ComparisonCardData } from "@/types/home";
import type { ApiProductFilter, ProductCardData } from "@/types/product";
import type { ProductDetail, ProductOffers } from "@/types/product-detail";

import { toProductCard } from "./card";
import { toProductDetail } from "./detail";
import { toProductOffers } from "./offers";

const SIMILAR_COUNT = 4;
// O máximo que a API aceita.
const MAX_PAGE_SIZE = 100;

async function loadProduct(slug: string): Promise<ProductDetail | "not-found"> {
  "use cache";
  cacheLife("minutes");

  const { data, response } = await api.GET("/api/v1/products/slug/{slug}", { params: { path: { slug } } });
  if (response.status === 404) return "not-found";
  if (!data) throw new Error(`A API respondeu ${response.status}`);

  return toProductDetail(data);
}

async function loadOffers(id: string): Promise<ProductOffers> {
  "use cache";
  cacheLife("minutes");

  const { data, response } = await api.GET("/api/v1/products/{id}/prices", { params: { path: { id } } });
  if (!data) throw new Error(`A API respondeu ${response.status}`);

  return toProductOffers(data);
}

async function loadComparisons(id: string): Promise<ComparisonCardData[]> {
  "use cache";
  cacheLife("minutes");

  const { data, response } = await api.GET("/api/v1/products/{id}/comparisons", { params: { path: { id } } });
  if (!data) throw new Error(`A API respondeu ${response.status}`);

  return data.map(toComparisonCard);
}

/** Melhor preço à vista de cada produto compatível, pelo id. Quem não tem preço fica de fora. */
async function loadCompatiblePrices(id: string): Promise<Record<string, number>> {
  "use cache";
  cacheLife("minutes");

  const { data, response } = await api.POST("/api/v1/products/filter", {
    params: { query: { page: 1, pageSize: MAX_PAGE_SIZE } },
    body: { compatibleWithProductId: id, sort: "WithPriceFirst" },
  });
  if (!data) throw new Error(`A API respondeu ${response.status}`);

  return Object.fromEntries((data.items ?? []).flatMap((item) => (item.id && item.bestPrice?.cashPrice ? [[item.id, item.bestPrice.cashPrice]] : [])));
}

async function loadSimilar({ id, productType, level }: Pick<ProductDetail, "id" | "productType" | "level">): Promise<ProductCardData[]> {
  "use cache";
  cacheLife("minutes");

  const load = async (filter: ApiProductFilter) => {
    const { data, response } = await api.POST("/api/v1/products/filter", {
      // Um a mais, porque o próprio produto pode vir na lista.
      params: { query: { page: 1, pageSize: SIMILAR_COUNT * 2 + 1 } },
      body: { productTypes: [productType], statuses: ["Active"], sort: "WithPriceFirst", ...filter },
    });
    if (!data) throw new Error(`A API respondeu ${response.status}`);

    return (data.items ?? []).filter((item) => item.id !== id).map(toProductCard);
  };

  // Primeiro os do mesmo nível; os outros da categoria completam a linha.
  const [sameLevel, sameType] = await Promise.all([level ? load({ targetLevels: [level] }) : [], load({})]);
  const shown = new Set(sameLevel.map((product) => product.id));

  return [...sameLevel, ...sameType.filter((product) => !shown.has(product.id))].slice(0, SIMILAR_COUNT);
}

/** Produto pelo endereço dele. Null se a API não responder. */
export const getProduct = (slug: string) => orNull("getProduct", () => loadProduct(slug));

/** Anúncios do produto. Null se a API não responder. */
export const getOffers = (id: string) => orNull("getOffers", () => loadOffers(id));

/** Melhor preço dos produtos compatíveis, pelo id. Null se a API não responder. */
export const getCompatiblePrices = (id: string) => orNull("getCompatiblePrices", () => loadCompatiblePrices(id));

/** O que a página mostra além do produto. Cada parte é null se a API não responder. */
export async function getProductExtras(product: ProductDetail) {
  const { id, productType, level } = product;
  const [offers, comparisons, similar, compatiblePrices] = await Promise.all([
    getOffers(id),
    orNull("getProductComparisons", () => loadComparisons(id)),
    orNull("getSimilar", () => loadSimilar({ id, productType, level })),
    product.compatibility.length > 0 ? getCompatiblePrices(id) : null,
  ]);

  return { offers, comparisons: comparisons ?? [], similar: similar ?? [], compatiblePrices };
}
