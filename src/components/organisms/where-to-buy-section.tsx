import { OfferRow, Section } from "@/components/molecules";
import { formatPrice } from "@/lib/format";
import type { ProductOffers } from "@/types/product-detail";

/** Todas as opções de compra do produto, da melhor para a pior. */
export function WhereToBuySection({ id, data }: { id: string; data: ProductOffers | null }) {
  if (!data?.offers.length) return null;

  return (
    <Section id={id} title="Onde comprar">
      <ul className="divide-y divide-line overflow-hidden rounded-xl border border-line bg-surface">
        {data.offers.map((offer) => (
          <li key={offer.id}>
            <OfferRow offer={offer} isBest={offer.id === data.best?.id} />
          </li>
        ))}
      </ul>
      <p className="mt-3 text-sm text-muted">
        {data.average && `Preço médio entre as lojas: ${formatPrice(data.average)}. `}
        Confira o valor na loja antes de comprar: os preços podem mudar.
      </p>
    </Section>
  );
}
