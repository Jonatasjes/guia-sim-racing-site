/** Endereços do site, num lugar só. */
export const routes = {
  home: "/",
  products: "/produtos",
  product: (slug: string) => `/produtos/${slug}`,
  comparisons: "/comparacoes",
  comparison: (slug: string) => `/comparacoes/${slug}`,
  reviews: "/reviews",
  /** O teste de compatibilidade fica na página inicial. */
  compatibility: "/#compatibilidade",
};

/** Parâmetros da URL. */
export const params = {
  search: "busca",
  type: "tipo",
  level: "nivel",
  compatibleWith: "compativel",
  base: "base",
};

/** Listagem de produtos já filtrada (ex.: `/produtos?tipo=WheelBase`). */
export const productsWith = (filter: Partial<Record<"type" | "level" | "compatibleWith", string>>) =>
  `${routes.products}?${new URLSearchParams(Object.entries(filter).map(([key, value]) => [params[key as keyof typeof filter], value]))}`;
