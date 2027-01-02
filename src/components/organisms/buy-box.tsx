import { ArrowLink, InternationalLabel, StoreLink } from "@/components/atoms";
import { formatCount, formatDaysAgo, formatInstallments, formatPrice } from "@/lib/format";
import { hostOf } from "@/lib/url";
import type { ProductOffers } from "@/types/product-detail";

type BuyBoxProps = {
  /** Null se a API não respondeu. */
  data: ProductOffers | null;
  referenceUrl: string | null;
  /** Âncora da seção com todas as lojas. */
  offersId: string;
};

/** Melhor preço com o link da loja e o atalho para as outras opções de compra. */
export function BuyBox({ data, referenceUrl, offersId }: BuyBoxProps) {
  const best = data?.best;
  const others = (data?.offers.length ?? 0) - (best ? 1 : 0);

  return (
    <div className="rounded-xl border border-line bg-surface p-5 max-sm:p-4">
      {best ? (
        <>
          <p className="text-sm font-semibold text-muted">Melhor preço · {best.sellerName}</p>
          <p className="mt-0.5 text-4xl font-extrabold tracking-[-0.04em]">{formatPrice(best.cash)}</p>
          <p className="mt-1 text-sm text-muted">
            à vista
            {best.installments && ` · ou ${formatInstallments(best.installments)}`}
          </p>
          {best.isInternational && <InternationalLabel className="mt-1.5" />}
          {best.note && <p className="mt-1.5 break-words text-sm">{best.note}</p>}
          <StoreLink href={best.url} className="mt-4 min-h-12 w-full text-base">
            Ir para a loja
          </StoreLink>
          <p className="mt-2.5 text-xs text-muted">
            {best.soldBy ? `Vendido por ${best.soldBy} · preço` : "Preço"} visto {formatDaysAgo(best.seenAt)}
          </p>
        </>
      ) : (
        <>
          <p className="text-lg font-bold">{data ? "Sem preço no momento" : "Não foi possível carregar os preços"}</p>
          <p className="mt-1 text-sm text-muted">
            {!data
              ? "Tente de novo em alguns minutos."
              : others > 0
                ? "Nenhuma loja tem preço confirmado agora, mas você pode conferir direto nelas."
                : "Ainda não encontramos este produto à venda nas lojas que acompanhamos."}
          </p>
          {data && others === 0 && referenceUrl && (
            <StoreLink href={referenceUrl} variant="secondary" className="mt-4 w-full">
              Ver em {hostOf(referenceUrl)}
            </StoreLink>
          )}
        </>
      )}
      {others > 0 && (
        <ArrowLink href={`#${offersId}`} className="mt-1">
          {best ? `Ver ${others === 1 ? "outra opção" : `outras ${others} opções`} de compra` : `Ver ${formatCount(others, "loja", "lojas")}`}
        </ArrowLink>
      )}
      {data?.hasAffiliateLink && (
        <p className="mt-3 border-t border-line pt-3 text-xs text-muted">
          Links de afiliado: podemos receber comissão, sem custo extra para você.
        </p>
      )}
    </div>
  );
}
