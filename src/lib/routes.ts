/** Endereços do site, num lugar só. */
export const routes = {
  home: "/",
  products: "/produtos",
  product: (slug: string) => `/produtos/${slug}`,
  comparisons: "/comparacoes",
  comparison: (slug: string) => `/comparacoes/${slug}`,
  reviews: "/reviews",
  /** O endereço do review é o do produto. */
  review: (slug: string) => `/reviews/${slug}`,
  /** O teste de compatibilidade fica na página inicial. */
  compatibility: "/#compatibilidade",
};

/** Parâmetros da URL. */
export const params = {
  search: "busca",
  type: "tipo",
  brand: "marca",
  platform: "plataforma",
  level: "nivel",
  minPrice: "precomin",
  maxPrice: "precomax",
  compatibleWith: "compativel",
  page: "pagina",
  base: "base",
};
