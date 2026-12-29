import "server-only";

import { cacheLife } from "next/cache";

import { api } from "@/lib/api/client";
import { orNull } from "@/lib/api/or-null";
import { PLATFORM_FAMILY } from "@/lib/labels";
import type { ApiProductFilter, CatalogEntry, Platform, ProductFilters, ProductListing, ProductPage } from "@/types/product";

import { toProductCard } from "./card";

const PAGE_SIZE = 24;
const CATALOG_PAGE_SIZE = 100;
// Teto de segurança para não percorrer a listagem sem fim.
const CATALOG_MAX_PAGES = 10;

const PLATFORMS = Object.keys(PLATFORM_FAMILY) as Platform[];

const toRequest = (filters: ProductFilters, compatibleWithProductId: string | null): ApiProductFilter => ({
  search: filters.search || null,
  productTypes: filters.types,
  brands: filters.brands,
  platforms: PLATFORMS.filter((platform) => filters.platforms.includes(PLATFORM_FAMILY[platform])),
  targetLevels: filters.levels,
  compatibleWithProductId,
  minPrice: filters.price.min,
  maxPrice: filters.price.max,
  sort: "WithPriceFirst",
});

async function fetchPage(request: ApiProductFilter, page: number): Promise<ProductPage> {
  const { data, response } = await api.POST("/api/v1/products/filter", {
    params: { query: { page, pageSize: PAGE_SIZE } },
    body: request,
  });
  if (!data) throw new Error(`A API respondeu ${response.status}`);

  const totalCount = data.totalCount ?? 0;

  return {
    page,
    pageCount: Math.max(1, Math.ceil(totalCount / PAGE_SIZE)),
    totalCount,
    items: (data.items ?? []).map(toProductCard),
  };
}

async function fetchCachedPage(request: ApiProductFilter, page: number) {
  "use cache";
  cacheLife("minutes");

  return fetchPage(request, page);
}

async function loadProducts(request: ApiProductFilter, page: number): Promise<ProductPage> {
  // O texto digitado quase nunca se repete: guardar cada busca só encheria o cache.
  const load = request.search ? fetchPage : fetchCachedPage;
  const result = await load(request, page);

  // Link antigo para uma página que não existe mais: mostra a última.
  return page > result.pageCount ? load(request, result.pageCount) : result;
}

async function loadCatalog(): Promise<CatalogEntry[]> {
  "use cache";
  cacheLife("minutes");

  const entries: CatalogEntry[] = [];

  for (let page = 1; page <= CATALOG_MAX_PAGES; page++) {
    const { data, response } = await api.GET("/api/v1/products", { params: { query: { page, pageSize: CATALOG_PAGE_SIZE } } });
    if (!data) throw new Error(`A API respondeu ${response.status}`);

    entries.push(
      ...(data.items ?? []).map((item) => ({
        id: item.id ?? "",
        slug: item.slug ?? "",
        name: item.name ?? "",
        brand: item.brand ?? "",
        productType: item.productType ?? "Kit",
        level: item.targetLevel ?? null,
        price: item.bestPrice?.cashPrice ?? null,
      })),
    );
    if (page * CATALOG_PAGE_SIZE >= (data.totalCount ?? 0)) break;
  }

  return entries;
}

/** O catálogo inteiro, resumido. Null se a API não responder. */
export const getCatalog = () => orNull("getCatalog", loadCatalog);

/** Uma página da listagem, com o catálogo resumido para montar os filtros. */
export async function getProductListing(filters: ProductFilters, page: number): Promise<ProductListing> {
  const catalog = await getCatalog();
  if (!catalog) return { status: "error" };

  const compatible = catalog.find((product) => product.slug === filters.compatibleWith) ?? null;
  // Sem o produto do "compatível com", a lista sairia sem esse filtro e enganaria.
  if (filters.compatibleWith && !compatible) return { status: "unknown-compatible" };

  const results = await orNull("getProducts", () => loadProducts(toRequest(filters, compatible?.id ?? null), page));

  return results ? { status: "ok", catalog, results, compatibleName: compatible?.name ?? null } : { status: "error" };
}
