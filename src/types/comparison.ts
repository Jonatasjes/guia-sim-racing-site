import type { components } from "@/lib/api/schema";

import type { ProductPhotoData } from "./home";

type Schemas = components["schemas"];

export type ApiComparisonPage = Schemas["ResponseComparisonPageJson"];
export type ApiComparedProduct = Schemas["ResponseComparisonProductJson"];

export type ComparedProduct = ProductPhotoData & { id: string; slug: string; brand: string; isDiscontinued: boolean };

/** Uma característica, com o valor de cada produto na ordem deles. Null é não informado. */
export type ComparisonRow = { label: string; values: (string | null)[]; isDifferent: boolean };

/** Características de uma peça (ex.: "Volante"). Sem título, são as do produto. */
export type ComparisonGroup = { title: string | null; rows: ComparisonRow[] };

export type ComparisonDetail = {
  slug: string;
  title: string;
  summary: string | null;
  updatedAt: string;
  /** Texto da comparação, já limpo. Vazio quando não há. */
  html: string;
  /** Id do vídeo no YouTube. Null quando não há vídeo. */
  videoId: string | null;
  products: ComparedProduct[];
  groups: ComparisonGroup[];
};
