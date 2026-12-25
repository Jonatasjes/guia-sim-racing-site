import type { components } from "@/lib/api/schema";

import type { ProductCardData, ProductType, TargetLevel } from "./product";

type Schemas = components["schemas"];

export type ApiHome = Schemas["ResponseHomeJson"];
export type ApiComparisonSummary = Schemas["ResponseComparisonSummaryJson"];
export type ApiProductReview = Schemas["ResponseProductReviewJson"];

/** Foto de um produto citado num card. */
export type ProductPhotoData = { name: string; imageUrl: string | null; productType: ProductType };

export type ComparisonCardData = {
  slug: string;
  title: string;
  summary: string | null;
  products: ProductPhotoData[];
};

export type ReviewCardData = ProductPhotoData & {
  slug: string;
  publishedAt: string;
  hasText: boolean;
  hasVideo: boolean;
};

export type HomeData = {
  categories: { type: ProductType; count: number }[];
  levels: { level: TargetLevel; count: number }[];
  offers: ProductCardData[];
  comparisons: ComparisonCardData[];
  reviews: ReviewCardData[];
};

/** Produto com base (a base avulsa ou um kit), para o teste de compatibilidade. */
export type BaseOption = { id: string; slug: string; name: string; imageUrl: string | null; productType: ProductType };

export type CompatibleProducts = { items: ProductCardData[]; totalCount: number };
