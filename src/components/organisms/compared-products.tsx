import { ComparedProductCard } from "@/components/molecules";
import type { ComparedProduct } from "@/types/comparison";
import type { ProductOffers } from "@/types/product-detail";

// Uma coluna por produto, para a linha ficar sempre cheia.
const COLUMNS: Record<number, string> = { 2: "", 3: "lg:grid-cols-3" };

type ComparedProductsProps = {
  products: ComparedProduct[];
  /** Os anúncios de cada produto, na mesma ordem. */
  offers: (ProductOffers | null)[];
};

/** Os produtos da comparação, com preço e onde comprar. */
export function ComparedProducts({ products, offers }: ComparedProductsProps) {
  return (
    <div>
      <ul className={`grid grid-cols-2 gap-3.5 max-sm:gap-2.5 ${COLUMNS[products.length] ?? "lg:grid-cols-4"}`}>
        {products.map((product, index) => (
          <li key={product.id}>
            <ComparedProductCard product={product} offers={offers[index]} />
          </li>
        ))}
      </ul>
      {offers.some((data) => data?.best && data.hasAffiliateLink) && (
        <p className="mt-3 text-sm text-muted">Links de afiliado: podemos receber comissão, sem custo extra para você.</p>
      )}
    </div>
  );
}
