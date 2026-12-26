import "server-only";

import { cacheLife } from "next/cache";

import { api } from "@/lib/api/client";
import { orNull } from "@/lib/api/or-null";
import type { ReviewCardData } from "@/types/home";

import { toReviewCard } from "./card";

const PAGE_SIZE = 100;
// Teto de segurança para não percorrer a listagem sem fim.
const MAX_PAGES = 5;

async function loadReviews(): Promise<ReviewCardData[]> {
  "use cache";
  cacheLife("minutes");

  const reviews: ReviewCardData[] = [];

  for (let page = 1; page <= MAX_PAGES; page++) {
    const { data, response } = await api.GET("/api/v1/reviews", { params: { query: { page, pageSize: PAGE_SIZE } } });
    if (!data) throw new Error(`A API respondeu ${response.status}`);

    reviews.push(...(data.items ?? []).map(toReviewCard));
    if (page * PAGE_SIZE >= (data.totalCount ?? 0)) break;
  }

  return reviews;
}

/** Outros reviews para continuar lendo: primeiro os do mesmo tipo de produto. */
export function pickOtherReviews(reviews: ReviewCardData[], { slug, productType }: Pick<ReviewCardData, "slug" | "productType">, count: number) {
  const others = reviews.filter((review) => review.slug !== slug);
  const isSameType = (review: ReviewCardData) => review.productType === productType;

  return [...others.filter(isSameType), ...others.filter((review) => !isSameType(review))].slice(0, count);
}

/** Reviews publicados, do mais novo para o mais antigo. Null se a API não responder. */
export const getReviews = () => orNull("getReviews", loadReviews);
