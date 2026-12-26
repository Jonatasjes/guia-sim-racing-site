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
  compatibility: "/compatibilidade",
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

/** Teste de compatibilidade já com a base ou o kit escolhido. */
export const compatibilityHref = (slug: string) => `${routes.compatibility}?${new URLSearchParams({ [params.base]: slug })}`;
