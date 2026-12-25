import { ArrowLink } from "@/components/atoms";
import { ProductCard, Section } from "@/components/molecules";
import { routes } from "@/lib/routes";
import type { ProductCardData } from "@/types/product";

/** Produtos com preço atualizado. No celular mostra só os 4 primeiros, para a página não ficar longa. */
export function OfferSection({ products }: { products: ProductCardData[] }) {
  if (products.length === 0) return null;

  return (
    <Section id="precos" title="Melhores preços agora" action={<ArrowLink href={routes.products}>Ver todos</ArrowLink>}>
      <ul className={`grid gap-3.5 max-lg:grid-cols-2 max-sm:gap-2.5 ${products.length === 3 ? "grid-cols-3" : "grid-cols-4"}`}>
        {products.map((product) => (
          <li key={product.id} className="grid max-sm:nth-[n+5]:hidden">
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
