import type { components } from "@/lib/api/schema";

type Schemas = components["schemas"];

export type ProductType = Schemas["ProductType"];
export type Platform = Schemas["Platform"];
export type TargetLevel = Schemas["TargetLevel"];
/** PC, PlayStation ou Xbox, sem separar as gerações. */
export type PlatformFamily = "pc" | "playstation" | "xbox";
export type ApiProductFilter = Schemas["RequestFilterProductJson"];
export type ApiProductSummary = Schemas["ResponseProductSummaryJson"];
export type ApiBestPrice = Schemas["ResponseBestPriceJson"];
export type ApiProductCard = Schemas["ResponseProductCardJson"];

/** Melhor preço atual do produto. */
export type Price = {
  cash: number;
  /** Quantidade e valor de cada parcela. Null se a loja não parcela ou não foi informado. */
  installments: { count: number; value: number } | null;
  sellerName: string;
  /** O produto vem de fora do Brasil. */
  isInternational: boolean;
  /** Observação sobre o preço, como a cor do produto. */
  note: string | null;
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
  /** Saiu de linha: ainda pode ser achado, mas não é fabricado. */
  isDiscontinued: boolean;
};

/** Faixa de preço, em reais inteiros. Null é sem limite. */
export type PriceRange = { min: number | null; max: number | null };

/** Filtros da listagem, como estão na URL. */
export type ProductFilters = {
  search: string;
  types: ProductType[];
  brands: string[];
  platforms: PlatformFamily[];
  levels: TargetLevel[];
  /** Com a faixa, só entram produtos com preço. */
  price: PriceRange;
  /** Slug do produto com que os resultados precisam funcionar. */
  compatibleWith: string | null;
};

export type ProductPage = { page: number; pageCount: number; totalCount: number; items: ProductCardData[] };

export type ProductListing =
  | { status: "ok"; catalog: CatalogEntry[]; results: ProductPage; compatibleName: string | null }
  /** O produto de "compatível com" não está no catálogo. */
  | { status: "unknown-compatible" }
  | { status: "error" };

/** O mínimo de cada produto do catálogo, para montar as opções dos filtros. */
export type CatalogEntry = {
  id: string;
  slug: string;
  name: string;
  brand: string;
  productType: ProductType;
  level: TargetLevel | null;
  /** Melhor preço à vista. */
  price: number | null;
};
