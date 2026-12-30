/** Endereços do site, num lugar só. */
export const routes = {
  home: "/",
  products: "/produtos",
  product: (slug: string) => `/produtos/${slug}`,
  setups: "/setups",
  setup: (slug: string) => `/setups/${slug}`,
  comparisons: "/comparacoes",
  comparison: (slug: string) => `/comparacoes/${slug}`,
  reviews: "/reviews",
  /** O endereço do review é o do produto. */
  review: (slug: string) => `/reviews/${slug}`,
  compatibility: "/compatibilidade",
  about: "/sobre",
  privacy: "/privacidade",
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
  budget: "orcamento",
  compatibleWith: "compativel",
  page: "pagina",
  equipment: "equipamento",
};

/** Teste de compatibilidade já com o equipamento escolhido. */
export const compatibilityHref = (slug: string) => `${routes.compatibility}?${new URLSearchParams({ [params.equipment]: slug })}`;
