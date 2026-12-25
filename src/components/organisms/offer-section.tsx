import { ArrowLink } from "@/components/atoms";
import { ProductGrid, Section } from "@/components/molecules";
import { routes } from "@/lib/routes";
import type { ProductCardData } from "@/types/product";

/** Produtos com preço atualizado. */
export function OfferSection({ products }: { products: ProductCardData[] }) {
  if (products.length === 0) return null;

  return (
    <Section id="precos" title="Melhores preços agora" action={<ArrowLink href={routes.products}>Ver todos</ArrowLink>}>
      <ProductGrid products={products} />
    </Section>
  );
}
