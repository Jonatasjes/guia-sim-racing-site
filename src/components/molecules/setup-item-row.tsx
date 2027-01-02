import Link from "next/link";

import { Heading, InternationalLabel, StoreLink } from "@/components/atoms";
import { formatDaysAgo, formatInstallments, formatPrice } from "@/lib/format";
import { CATEGORY_SINGULAR } from "@/lib/labels";
import { routes } from "@/lib/routes";
import type { SetupItem } from "@/types/setup";

import { ProductPhoto } from "./product-photo";

/** Produto do setup, com o melhor preço e o link da loja. */
export function SetupItemRow({ item, note }: { item: SetupItem; note?: string | null }) {
  const { price } = item;

  return (
    <article className="grid grid-cols-[128px_minmax(0,1fr)_auto] items-center gap-x-5 gap-y-3 p-4 max-sm:grid-cols-[84px_minmax(0,1fr)] max-sm:gap-x-3.5">
      <ProductPhoto {...item} decorative sizes="128px" className="h-24 rounded-lg max-sm:h-20" />
      <div className="min-w-0">
        <p className="text-xs font-semibold text-muted">
          {CATEGORY_SINGULAR[item.productType]} · {item.brand}
        </p>
        <Heading level={3} className="mt-0.5">
          <Link href={routes.product(item.slug)} className="hover:text-brand-text">
            {item.name}
          </Link>
        </Heading>
        {item.specs.length > 0 && <p className="mt-1 text-xs text-muted">{item.specs.join(" · ")}</p>}
        {note && <p className="mt-1.5 break-words text-sm">{note}</p>}
      </div>
      <div className="text-right max-sm:col-span-2 max-sm:text-left">
        {price ? (
          <>
            <p className="text-xl font-bold tracking-[-0.03em]">{formatPrice(price.cash)}</p>
            <p className="text-xs text-muted">à vista{price.installments && ` · ou ${formatInstallments(price.installments)}`}</p>
            {price.isInternational && <InternationalLabel className="my-0.5 justify-end max-sm:justify-start" />}
            {price.note && <p className="my-0.5 max-w-56 break-words text-xs max-sm:max-w-none sm:ml-auto">{price.note}</p>}
            <p className="text-xs text-muted">
              {price.sellerName} · visto {formatDaysAgo(price.seenAt)}
            </p>
            {item.storeUrl && (
              <StoreLink href={item.storeUrl} className="mt-2.5 max-sm:w-full">
                Ir para a loja
              </StoreLink>
            )}
          </>
        ) : (
          <p className="text-sm font-semibold text-muted">Sem preço no momento</p>
        )}
      </div>
    </article>
  );
}
