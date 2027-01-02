import "server-only";

import { cacheLife } from "next/cache";

import { api } from "@/lib/api/client";
import { orNull } from "@/lib/api/or-null";
import { toProductCard } from "@/lib/products/card";
import { toReviewHtml } from "@/lib/rich-text";
import { isHttpUrl, youtubeVideoId } from "@/lib/url";
import type { ApiSetupSummary, SetupCardData, SetupDetail, SetupItem } from "@/types/setup";

const toItem = (product: NonNullable<ApiSetupSummary["products"]>[number]): SetupItem => ({
  ...toProductCard(product),
  storeUrl: [product.bestPrice?.affiliateUrl, product.bestPrice?.url].find(isHttpUrl) ?? null,
  isAffiliate: isHttpUrl(product.bestPrice?.affiliateUrl),
});

const toSetupCard = (item: ApiSetupSummary): SetupCardData => ({
  slug: item.slug ?? "",
  title: item.title ?? "",
  summary: item.summary ?? null,
  platforms: item.platforms ?? [],
  total: item.totalPrice ?? null,
  updatedAt: item.updatedAt ?? "",
  items: (item.products ?? []).map(toItem),
  options: (item.options ?? []).flatMap(({ product, note }) => (product ? [{ ...toItem(product), note: note ?? null }] : [])),
});

/** Do mais barato para o mais caro; os sem total ficam no fim. */
const byTotal = (a: SetupCardData, b: SetupCardData) => (a.total ?? Infinity) - (b.total ?? Infinity) || a.title.localeCompare(b.title, "pt-BR");

async function loadSetups(): Promise<SetupCardData[]> {
  "use cache";
  cacheLife("minutes");

  const { data, response } = await api.GET("/api/v1/setups");
  if (!data) throw new Error(`A API respondeu ${response.status}`);

  return data.map(toSetupCard).sort(byTotal);
}

async function loadSetup(slug: string): Promise<SetupDetail | "not-found"> {
  "use cache";
  cacheLife("minutes");

  const { data, response } = await api.GET("/api/v1/setups/slug/{slug}", { params: { path: { slug } } });
  if (response.status === 404) return "not-found";
  if (!data) throw new Error(`A API respondeu ${response.status}`);

  return { ...toSetupCard(data), html: toReviewHtml(data.content), videoId: youtubeVideoId(data.youtubeUrl) };
}

/** Setups publicados, do mais barato para o mais caro. Null se a API não responder. */
export const getSetups = () => orNull("getSetups", loadSetups);

/** Setup pelo endereço dele. Null se a API não responder. */
export const getSetup = (slug: string) => orNull("getSetup", () => loadSetup(slug));
