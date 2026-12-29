import "server-only";

import { env } from "@/lib/config/env";
import { routes } from "@/lib/routes";
import type { ComparisonDetail } from "@/types/comparison";
import type { ProductDetail, ProductOffers } from "@/types/product-detail";

// Dados estruturados (schema.org) para o Google. Regra: só entra o que o visitante também vê na página.

const CONTEXT = "https://schema.org";
const SITE_NAME = "Guia Sim Racing";

/** Endereço completo. Links que já são completos ficam como estão. */
const absolute = (path: string) => new URL(path, env.siteUrl).href;

const publisher = () => ({ "@type": "Organization", name: SITE_NAME, url: absolute(routes.home), logo: absolute("/logo-light.png") });

const productInfo = ({ name, brand, imageUrls }: Pick<ProductDetail, "name" | "brand" | "imageUrls">) => ({
  "@type": "Product",
  name,
  ...(brand && { brand: { "@type": "Brand", name: brand } }),
  ...(imageUrls.length > 0 && { image: imageUrls.map(absolute) }),
});

/** O nome do site, para o Google mostrar no resultado no lugar do domínio. */
export const siteData = () => ({
  "@context": CONTEXT,
  "@type": "WebSite",
  name: SITE_NAME,
  url: absolute(routes.home),
  inLanguage: "pt-BR",
  publisher: publisher(),
});

/** Caminho até a página. O último item é a própria página. */
export const breadcrumbData = (links: { href: string; label: string }[]) => ({
  "@context": CONTEXT,
  "@type": "BreadcrumbList",
  itemListElement: links.map(({ href, label }, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: label,
    item: absolute(href),
  })),
});

/**
 * Produto com a faixa de preço entre as lojas. Só contam os preços atuais e em estoque; sem nenhum, é
 * null, porque o Google recusa um produto sem preço nem avaliação.
 */
export function productData(product: ProductDetail, offers: ProductOffers | null) {
  const prices = (offers?.offers ?? []).filter((offer) => offer.status === "current").map((offer) => offer.cash);
  if (prices.length === 0) return null;

  return {
    "@context": CONTEXT,
    ...productInfo(product),
    url: absolute(routes.product(product.slug)),
    ...(product.overview && { description: product.overview }),
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "BRL",
      lowPrice: Math.min(...prices),
      highPrice: Math.max(...prices),
      offerCount: prices.length,
      availability: `${CONTEXT}/InStock`,
    },
  };
}

/** Review do produto. O site não dá nota, e sem nota o Google exige autor e data: sem a data, é null. */
export function reviewData(product: ProductDetail, publishedAt: string | undefined) {
  if (!publishedAt) return null;

  return {
    "@context": CONTEXT,
    "@type": "Review",
    name: `Review: ${product.name}`,
    url: absolute(routes.review(product.slug)),
    datePublished: publishedAt,
    inLanguage: "pt-BR",
    author: publisher(),
    publisher: publisher(),
    itemReviewed: { ...productInfo(product), url: absolute(routes.product(product.slug)) },
  };
}

/** Comparação, como artigo: ela fala de vários produtos, e o Google só aceita Product em página de um. */
export function comparisonData({ slug, title, summary, updatedAt, products }: ComparisonDetail) {
  const images = products.flatMap((product) => product.imageUrl ?? []);

  return {
    "@context": CONTEXT,
    "@type": "Article",
    headline: title,
    url: absolute(routes.comparison(slug)),
    ...(summary && { description: summary }),
    ...(images.length > 0 && { image: images.map(absolute) }),
    ...(updatedAt && { dateModified: updatedAt }),
    inLanguage: "pt-BR",
    author: publisher(),
    publisher: publisher(),
  };
}
