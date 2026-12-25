import type { components } from "@/lib/api/schema";

import type { ProductPhotoData } from "./home";
import type { Price, ProductType, TargetLevel } from "./product";

type Schemas = components["schemas"];

export type ApiProduct = Schemas["ResponseProductJson"];
export type ApiProductComponent = Schemas["ResponseProductComponentJson"];
export type ApiCompatibleProduct = Schemas["ResponseCompatibleProductJson"];
export type ApiComponentReference = Schemas["ResponseComponentReferenceJson"];
export type ApiProductPrices = Schemas["ResponseProductPricesJson"];
export type ApiListing = Schemas["ResponseListingJson"];

export type Spec = { label: string; value: string };

/** Peça que vem no produto. Um produto avulso tem uma só; um kit, várias. */
export type ProductPart = {
  id: string;
  /** Página da peça vendida avulsa. Null se for este mesmo produto ou se ela só vier em kits. */
  slug: string | null;
  name: string;
  productType: ProductType;
  typeLabel: string;
  quantity: number;
  imageUrl: string | null;
  specs: Spec[];
  notes: string | null;
};

export type PartLink = { name: string; slug: string | null };

/** Uma forma de usar os dois juntos. */
export type CompatibleUse = {
  /** Como se liga e em quais plataformas (ex.: "Ligado na base · PC, PS4 e PS5"). */
  details: string;
  /** Peça sem a qual não funciona (ex.: um adaptador). */
  required: PartLink | null;
  notes: string | null;
};

/** Produto que funciona com o da página. */
export type CompatibleItem = ProductPhotoData & { id: string; slug: string; uses: CompatibleUse[] };

export type CompatibilityGroup = { label: string; items: CompatibleItem[] };

export type ProductDetail = {
  id: string;
  slug: string;
  name: string;
  brand: string;
  productType: ProductType;
  isDiscontinued: boolean;
  level: TargetLevel | null;
  /** Texto curto de apresentação. */
  overview: string | null;
  /** Plataformas, nível, conexão e peso. */
  facts: Spec[];
  imageUrls: string[];
  parts: ProductPart[];
  compatibility: CompatibilityGroup[];
  review: { html: string; videoId: string | null };
  /** Página do produto em outro site, para quando não há anúncio. */
  referenceUrl: string | null;
};

/** Situação do preço de um anúncio: atual, visto há mais de uma semana ou sem estoque. */
export type OfferStatus = "current" | "outdated" | "out-of-stock";

/** Anúncio do produto numa loja. */
export type Offer = Price & {
  id: string;
  /** Link de afiliado, quando existe. */
  url: string;
  /** Quem vende dentro do marketplace. Null quando é a própria loja. */
  soldBy: string | null;
  /** 0 é grátis; null é desconhecido. */
  shipping: number | null;
  status: OfferStatus;
};

export type ProductOffers = {
  /** O melhor preço atual vem primeiro. */
  offers: Offer[];
  best: Offer | null;
  /** Média entre as lojas. Null com menos de duas lojas com preço atual. */
  average: number | null;
  hasAffiliateLink: boolean;
};
