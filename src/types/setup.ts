import type { components } from "@/lib/api/schema";

import type { Platform, PriceRange, ProductCardData } from "./product";

type Schemas = components["schemas"];

export type ApiSetupSummary = Schemas["ResponseSetupSummaryJson"];
export type ApiSetup = Schemas["ResponseSetupJson"];

/** Produto do setup, com o link da loja do melhor preço. */
export type SetupItem = ProductCardData & {
  /** Link de afiliado, quando existe. Null sem preço atual. */
  storeUrl: string | null;
  isAffiliate: boolean;
};

/** Outra opção para uma peça ou algo para comprar depois. */
export type SetupOptionItem = SetupItem & { note: string | null };

export type SetupCardData = {
  slug: string;
  title: string;
  summary: string | null;
  platforms: Platform[];
  /** Soma do melhor preço à vista de cada produto. Null se algum está sem preço atual. */
  total: number | null;
  updatedAt: string;
  items: SetupItem[];
  /** Não entram no total. */
  options: SetupOptionItem[];
};

export type SetupDetail = SetupCardData & {
  /** Por que estes produtos, já limpo. Vazio quando não há. */
  html: string;
  /** Id do vídeo no YouTube. Null quando não há vídeo. */
  videoId: string | null;
};

/** Filtros da página de setups, como estão na URL. */
export type SetupFilters = {
  /** Faixa do total. Com ela, só entram setups com o total completo. */
  budget: PriceRange;
  platform: Platform | null;
};
