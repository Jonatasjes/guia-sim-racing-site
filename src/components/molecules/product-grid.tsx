import type { ProductCardData } from "@/types/product";

import { ProductCard } from "./product-card";

/** Uma linha de produtos. No celular mostra só os 4 primeiros, para a página não ficar longa. */
export function ProductGrid({ products }: { products: ProductCardData[] }) {
  return (
    <ul className={`grid gap-3.5 max-lg:grid-cols-2 max-sm:gap-2.5 ${products.length === 3 ? "grid-cols-3" : "grid-cols-4"}`}>
      {products.map((product) => (
        <li key={product.id} className="grid max-sm:nth-[n+5]:hidden">
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  );
}
