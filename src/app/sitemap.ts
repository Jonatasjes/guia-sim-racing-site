import type { MetadataRoute } from "next";
import { connection } from "next/server";

import { getComparisons } from "@/lib/comparisons/queries";
import { env } from "@/lib/config/env";
import { CATEGORY_ORDER } from "@/lib/labels";
import { productsHref } from "@/lib/products/filters";
import { getCatalog } from "@/lib/products/queries";
import { getReviews } from "@/lib/reviews/queries";
import { routes } from "@/lib/routes";
import { setupOptions, setupsHref } from "@/lib/setups/filters";
import { getSetups } from "@/lib/setups/queries";

/** Todas as páginas que devem aparecer no Google. Produto, review ou comparação novos entram sozinhos. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Montado na visita (com os dados em cache por alguns minutos), nunca no build.
  await connection();
  const [catalog, reviews, comparisons, setups] = await Promise.all([getCatalog(), getReviews(), getComparisons(), getSetups()]);

  // Melhor um erro, que faz o Google voltar depois, do que uma lista incompleta.
  if (!catalog || !reviews || !comparisons || !setups) throw new Error("Sitemap indisponível: a API não respondeu.");

  const categories = CATEGORY_ORDER.filter((type) => catalog.some((product) => product.productType === type));
  const options = setupOptions(setups);
  const page = (path: string) => ({ url: `${env.siteUrl}${path}` });

  return [
    ...[routes.home, routes.products, routes.setups, routes.comparisons, routes.reviews, routes.compatibility, routes.about, routes.privacy].map(page),
    ...categories.map((type) => page(productsHref({ types: [type] }))),
    ...catalog.map(({ slug }) => page(routes.product(slug))),
    ...[...options.budgets, ...options.platforms].map(({ filters }) => page(setupsHref(filters))),
    ...setups.map(({ slug }) => page(routes.setup(slug))),
    ...reviews.map(({ slug }) => page(routes.review(slug))),
    ...comparisons.map(({ slug, updatedAt }) => ({ ...page(routes.comparison(slug)), ...(updatedAt && { lastModified: updatedAt }) })),
  ];
}
