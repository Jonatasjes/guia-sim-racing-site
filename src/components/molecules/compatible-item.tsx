import Link from "next/link";

import { formatPrice } from "@/lib/format";
import { routes } from "@/lib/routes";
import type { CompatibleItem as CompatibleItemData } from "@/types/product-detail";

import { ProductPhoto } from "./product-photo";

type CompatibleItemProps = {
  item: CompatibleItemData;
  /** Melhor preço à vista. Null quando não há preço. */
  price: number | null;
  /** false quando os preços não carregaram: melhor não dizer nada do que dizer que não há preço. */
  hasPrices: boolean;
};

/** Produto que funciona com o da página, com o que é preciso saber antes de comprar. */
export function CompatibleItem({ item, price, hasPrices }: CompatibleItemProps) {
  return (
    <article className="relative flex h-full items-start gap-4 rounded-xl border border-line bg-surface p-3 transition-colors focus-within:border-brand hover:border-brand">
      <ProductPhoto {...item} decorative sizes="80px" className="size-20 shrink-0 rounded-lg" />
      <div className="min-w-0 py-0.5 text-sm">
        <h4 className="font-bold">
          <Link href={routes.product(item.slug)} className="outline-none after:absolute after:inset-0">
            {item.name}
          </Link>
        </h4>
        {item.uses.map((use, index) => (
          <div key={index} className="not-first-of-type:mt-3">
            <p className="text-xs text-muted">{use.details}</p>
            {use.required && (
              <p className="mt-1.5 font-medium">
                Exige{" "}
                {use.required.slug ? (
                  // Acima da área clicável do card.
                  <Link href={routes.product(use.required.slug)} className="relative z-10 text-brand-text underline underline-offset-2">
                    {use.required.name}
                  </Link>
                ) : (
                  use.required.name
                )}
              </p>
            )}
          </div>
        ))}
        {price !== null ? (
          <p className="mt-2">
            <span className="text-lg font-bold tracking-[-0.02em]">{formatPrice(price)}</span> <span className="text-xs text-muted">à vista</span>
          </p>
        ) : (
          hasPrices && <p className="mt-2 text-xs font-semibold text-muted">Sem preço no momento</p>
        )}
      </div>
    </article>
  );
}
