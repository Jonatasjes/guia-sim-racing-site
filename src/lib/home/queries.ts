import "server-only";

import { cacheLife } from "next/cache";
import { unstable_rethrow } from "next/navigation";

import { api } from "@/lib/api/client";
import { env } from "@/lib/config/env";
import { toImageUrl } from "@/lib/images";
import { CATEGORY_ORDER } from "@/lib/labels";
import { toProductCard } from "@/lib/products/card";
import type { ApiComparisonSummary, ApiHome, ApiProductReview, BaseOption, CompatibleProducts, HomeData, ProductPhotoData } from "@/types/home";
import type { ApiProductSummary, ProductType } from "@/types/product";

const PAGE_SIZE = 100;
// Teto de segurança para não percorrer a listagem sem fim.
const MAX_PAGES = 5;

/** Quantos volantes e quantos pedais aparecem no teste de compatibilidade. */
const COMPATIBLE_PER_TYPE = 2;

const toPhoto = (item: ApiProductSummary): ProductPhotoData => ({
  name: item.name ?? "",
  imageUrl: item.imageUrl ? toImageUrl(item.imageUrl) : null,
  productType: item.productType ?? "Kit",
});

const toComparison = (item: ApiComparisonSummary) => ({
  slug: item.slug ?? "",
  title: item.title ?? "",
  summary: item.summary ?? null,
  products: (item.products ?? []).map(toPhoto),
});

const toReview = (item: ApiProductReview) => ({
  ...toPhoto(item),
  slug: item.slug ?? "",
  publishedAt: item.publishedAt ?? "",
  hasText: item.hasText ?? false,
  hasVideo: Boolean(item.youtubeUrl),
});

function toHome(data: ApiHome): HomeData {
  return {
    categories: (data.productTypes ?? [])
      .flatMap((item) => (item.productType ? [{ type: item.productType, count: item.count ?? 0 }] : []))
      .sort((a, b) => CATEGORY_ORDER.indexOf(a.type) - CATEGORY_ORDER.indexOf(b.type)),
    levels: (data.targetLevels ?? []).flatMap((item) => (item.targetLevel ? [{ level: item.targetLevel, count: item.count ?? 0 }] : [])),
    offers: (data.offers ?? []).map(toProductCard),
    comparisons: (data.comparisons ?? []).map(toComparison),
    reviews: (data.reviews ?? []).map(toReview),
  };
}

/*
 * As funções com "use cache" lançam erro quando a API falha, porque um erro não fica guardado: a próxima
 * visita tenta de novo. Quem chama usa `orNull`, para a página abrir mesmo sem a API.
 */
async function orNull<T>(name: string, load: () => Promise<T>): Promise<T | null> {
  try {
    return await load();
  } catch (error) {
    // Erros internos do Next (ex.: a pré-renderização interrompendo a chamada) não são falha da API.
    unstable_rethrow(error);
    console.error(`[${name}] Falha ao chamar a API em ${env.apiUrl}`, error);
    return null;
  }
}

async function loadHome(): Promise<HomeData> {
  "use cache";
  cacheLife("minutes");

  const { data, response } = await api.GET("/api/v1/home");
  if (!data) throw new Error(`A API respondeu ${response.status}`);

  return toHome(data);
}

async function loadBases(): Promise<BaseOption[]> {
  "use cache";
  cacheLife("minutes");

  const options: BaseOption[] = [];

  for (let page = 1; page <= MAX_PAGES; page++) {
    const { data, response } = await api.POST("/api/v1/products/filter", {
      params: { query: { page, pageSize: PAGE_SIZE } },
      // O filtro de torque só traz produtos que têm base: as avulsas e os kits.
      body: { minPeakTorqueNm: 0 },
    });
    if (!data) throw new Error(`A API respondeu ${response.status}`);

    options.push(...(data.items ?? []).map((item) => ({ ...toPhoto(item), id: item.id ?? "", slug: item.slug ?? "" })));
    if (page * PAGE_SIZE >= (data.totalCount ?? 0)) break;
  }

  return options;
}

async function loadCompatible(baseId: string): Promise<CompatibleProducts> {
  "use cache";
  cacheLife("minutes");

  const load = async (productType: ProductType) => {
    const { data, response } = await api.POST("/api/v1/products/filter", {
      params: { query: { page: 1, pageSize: COMPATIBLE_PER_TYPE * 2 } },
      body: { compatibleWithProductId: baseId, productTypes: [productType], statuses: ["Active"] },
    });
    if (!data) throw new Error(`A API respondeu ${response.status}`);

    return { items: (data.items ?? []).map(toProductCard), totalCount: data.totalCount ?? 0 };
  };

  const [wheels, pedals] = await Promise.all([load("SteeringWheel"), load("Pedal")]);

  // Metade de cada; se faltar de um tipo, o outro completa.
  const wheelCount = Math.max(COMPATIBLE_PER_TYPE, COMPATIBLE_PER_TYPE * 2 - pedals.items.length);
  const shownWheels = wheels.items.slice(0, wheelCount);

  return {
    items: [...shownWheels, ...pedals.items.slice(0, COMPATIBLE_PER_TYPE * 2 - shownWheels.length)],
    totalCount: wheels.totalCount + pedals.totalCount,
  };
}

/** Tudo o que a página inicial mostra. Null se a API não responder. */
export const getHome = () => orNull("getHome", loadHome);

/** Produtos que têm base, em ordem alfabética. Null se a API não responder. */
export const getBases = () => orNull("getBases", loadBases);

/** Volantes e pedais à venda que funcionam com a base. Null se a API não responder. */
export const getCompatible = (baseId: string) => orNull("getCompatible", () => loadCompatible(baseId));
