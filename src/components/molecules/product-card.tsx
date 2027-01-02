import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { Heading, InternationalLabel, Tag } from "@/components/atoms";
import { formatDaysAgo, formatInstallments, formatPrice } from "@/lib/format";
import { routes } from "@/lib/routes";
import type { ProductCardData } from "@/types/product";

import { ProductPhoto } from "./product-photo";

type ProductCardProps = {
  product: ProductCardData;
  className?: string;
  /** Para os cards que já aparecem ao abrir a página. */
  eager?: boolean;
};

/** Produto com foto, medidas e melhor preço. O card inteiro abre a página do produto. */
export function ProductCard({ product, className = "", eager }: ProductCardProps) {
  const { price } = product;

  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-xl border border-line bg-surface text-foreground transition-colors focus-within:border-brand hover:border-brand ${className}`}
    >
      <ProductPhoto {...product} decorative eager={eager} sizes="(min-width: 1024px) 310px, 50vw" className="h-44 max-sm:h-32" />
      {product.isDiscontinued && <Tag className="absolute left-2.5 top-2.5">Fora de linha</Tag>}
      <div className="flex flex-1 flex-col p-4 max-sm:p-3">
        <p className="text-xs font-semibold text-muted">{product.brand}</p>
        <Heading level={3} className="mt-0.5 line-clamp-2">
          {/* O ::after estica a área do link para o card todo. */}
          <Link href={routes.product(product.slug)} title={product.name} className="outline-none after:absolute after:inset-0">
            {product.name}
          </Link>
        </Heading>
        {product.specs.length > 0 && <p className="mt-1 text-xs leading-relaxed text-muted">{product.specs.join(" · ")}</p>}
        <div className="mt-auto pt-4">
          {price ? (
            <>
              <p className="text-2xl font-bold tracking-[-0.03em] max-sm:text-lg">{formatPrice(price.cash)}</p>
              <p className="text-xs text-muted">
                à vista
                {price.installments && ` · ou ${formatInstallments(price.installments)}`}
              </p>
              {price.isInternational && <InternationalLabel className="mt-1" />}
              {price.note && <p className="mt-1 line-clamp-2 break-words text-xs">{price.note}</p>}
              <p className="mt-3 border-t border-line pt-2.5 text-xs text-muted">
                {price.sellerName} · preço visto {formatDaysAgo(price.seenAt)}
              </p>
            </>
          ) : (
            <p className="font-semibold text-muted">Sem preço no momento</p>
          )}
          <p aria-hidden className="mt-2.5 flex items-center gap-1.5 text-sm font-semibold text-brand-text">
            Ver detalhes
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </p>
        </div>
      </div>
    </article>
  );
}
