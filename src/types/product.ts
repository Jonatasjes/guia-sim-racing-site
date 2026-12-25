import type { components } from "@/lib/api/schema";

type Schemas = components["schemas"];

export type ProductType = Schemas["ProductType"];
export type Platform = Schemas["Platform"];
export type TargetLevel = Schemas["TargetLevel"];
export type ApiProductSummary = Schemas["ResponseProductSummaryJson"];
export type ApiProductCard = Schemas["ResponseProductCardJson"];

/** Melhor preço atual do produto. */
export type Price = {
  cash: number;
  /** Quantidade e valor de cada parcela. Null se a loja não parcela ou não foi informado. */
  installments: { count: number; value: number } | null;
  sellerName: string;
  /** Quando o preço foi visto na loja. */
  seenAt: string;
};

/** Produto como aparece nos cards. */
export type ProductCardData = {
  id: string;
  slug: string;
  name: string;
  brand: string;
  productType: ProductType;
  /** Medidas principais, prontas para exibir (ex.: "9 Nm", "PC e Xbox"). */
  specs: string[];
  imageUrl: string | null;
  price: Price | null;
};
