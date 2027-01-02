import { InternationalLabel, StoreLink, Tag, type TagTone } from "@/components/atoms";
import { formatDaysAgo, formatInstallments, formatPrice } from "@/lib/format";
import type { Offer, OfferStatus } from "@/types/product-detail";

const TAGS: Record<OfferStatus, { label: string; tone: TagTone } | null> = {
  current: null,
  outdated: { label: "Preço pode ter mudado", tone: "neutral" },
  "out-of-stock": { label: "Sem estoque", tone: "neutral" },
};

function shippingLabel(shipping: number | null) {
  if (shipping === null) return "Frete calculado na loja";
  return shipping === 0 ? "Frete grátis" : `Frete de ${formatPrice(shipping)}`;
}

/** Uma opção de compra: loja, preço, frete e o link. */
export function OfferRow({ offer, isBest }: { offer: Offer; isBest: boolean }) {
  const tag = isBest ? { label: "Melhor preço", tone: "success" as const } : TAGS[offer.status];
  const isAvailable = offer.status !== "out-of-stock";

  return (
    <article className="grid items-center gap-x-6 gap-y-3 p-5 max-sm:p-4 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_170px]">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
          <h3 className="font-bold">{offer.sellerName}</h3>
          {tag && <Tag tone={tag.tone}>{tag.label}</Tag>}
        </div>
        {offer.soldBy && <p className="mt-0.5 break-words text-sm">Vendido por {offer.soldBy}</p>}
        <p className="mt-0.5 text-xs text-muted">
          {shippingLabel(offer.shipping)} · preço visto {formatDaysAgo(offer.seenAt)}
        </p>
      </div>
      <div>
        <p className={`text-xl font-bold tracking-[-0.03em] ${isAvailable ? "" : "text-muted"}`}>{formatPrice(offer.cash)}</p>
        <p className="text-xs text-muted">
          à vista
          {offer.installments && ` · ou ${formatInstallments(offer.installments)}`}
        </p>
        {offer.isInternational && <InternationalLabel className="mt-1" />}
        {offer.note && <p className="mt-1 break-words text-xs">{offer.note}</p>}
      </div>
      <StoreLink href={offer.url} variant={isBest ? "primary" : "secondary"} className="w-full">
        {isAvailable ? "Ir para a loja" : "Ver na loja"}
        <span className="sr-only"> {offer.soldBy ? `${offer.sellerName}, vendido por ${offer.soldBy}` : offer.sellerName}</span>
      </StoreLink>
    </article>
  );
}
