import { ArrowLink } from "@/components/atoms";
import { ProductGrid, Section } from "@/components/molecules";
import { CATEGORY_LABELS } from "@/lib/labels";
import { productsHref } from "@/lib/products/filters";
import type { ProductCardData, ProductType } from "@/types/product";

/** Outros produtos da mesma categoria, para quem ainda não se decidiu. */
export function SimilarSection({ id, productType, products }: { id: string; productType: ProductType; products: ProductCardData[] }) {
  if (products.length === 0) return null;

  return (
    <Section
      id={id}
      title={`Outras opções em ${CATEGORY_LABELS[productType].toLowerCase()}`}
      action={<ArrowLink href={productsHref({ types: [productType] })}>Ver todos</ArrowLink>}
    >
      <ProductGrid products={products} />
    </Section>
  );
}
