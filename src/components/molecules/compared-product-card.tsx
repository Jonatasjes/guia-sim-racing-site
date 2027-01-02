import Link from "next/link";

import { Heading, InternationalLabel, StoreLink, Tag } from "@/components/atoms";
import { formatDaysAgo, formatPrice } from "@/lib/format";
import { routes } from "@/lib/routes";
import type { ComparedProduct } from "@/types/comparison";
import type { ProductOffers } from "@/types/product-detail";

import { ProductPhoto } from "./product-photo";

type ComparedProductCardProps = {
  product: ComparedProduct;
  /** Null se os preços não carregaram. */
  offers: ProductOffers | null;
};

/** Produto da comparação, com o melhor preço e o link da loja. A foto e o nome abrem a página dele. */
export function ComparedProductCard({ product, offers }: ComparedProductCardProps) {
  const best = offers?.best;

  return (
    <article className="relative flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surface transition-colors focus-within:border-brand hover:border-brand">
      <ProductPhoto {...product} decorative eager sizes="(min-width: 1024px) 420px, 50vw" className="h-52 max-sm:h-32" />
      {product.isDiscontinued && <Tag className="absolute left-2.5 top-2.5">Fora de linha</Tag>}
      <div className="flex flex-1 flex-col p-4 max-sm:p-3">
        <p className="text-xs font-semibold text-muted">{product.brand}</p>
        <Heading level={2} className="mt-0.5 !text-lg max-sm:!text-base">
          <Link href={routes.product(product.slug)} className="outline-none after:absolute after:inset-0">
            {product.name}
          </Link>
        </Heading>
        <div className="mt-auto pt-4">
          {best ? (
            <>
              <p className="text-2xl font-bold tracking-[-0.03em] max-sm:text-lg">{formatPrice(best.cash)}</p>
              <p className="text-xs text-muted">
                à vista · {best.sellerName} · visto {formatDaysAgo(best.seenAt)}
              </p>
              {best.isInternational && <InternationalLabel className="mt-1" />}
              {best.note && <p className="mt-1 line-clamp-2 break-words text-xs">{best.note}</p>}
              {/* Acima da área clicável do card. */}
              <StoreLink href={best.url} className="relative z-10 mt-3 w-full max-sm:px-3">
                Ir para a loja
              </StoreLink>
            </>
          ) : (
            offers && <p className="font-semibold text-muted">Sem preço no momento</p>
          )}
        </div>
      </div>
    </article>
  );
}
