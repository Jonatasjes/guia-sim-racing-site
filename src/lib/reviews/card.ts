import { toProductPhoto } from "@/lib/products/card";
import type { ApiProductReview, ReviewCardData } from "@/types/home";

/** Review da API no formato dos cards. */
export const toReviewCard = (item: ApiProductReview): ReviewCardData => ({
  ...toProductPhoto(item),
  slug: item.slug ?? "",
  publishedAt: item.publishedAt ?? "",
  hasText: item.hasText ?? false,
  hasVideo: Boolean(item.youtubeUrl),
});
