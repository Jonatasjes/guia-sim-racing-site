import Link from "next/link";
import { Fragment } from "react";

import { Heading } from "@/components/atoms";
import { routes } from "@/lib/routes";
import type { ComparisonCardData } from "@/types/home";

import { ProductPhoto } from "./product-photo";

const MAX_PHOTOS = 3;

type ComparisonCardProps = {
  comparison: ComparisonCardData;
  /** Fotos ao lado do texto, para quando o card ocupa a linha toda. */
  wide?: boolean;
  /** 2 quando não há um título de seção acima dos cards. */
  titleLevel?: 2 | 3;
};

/** Comparação com as fotos dos produtos lado a lado. */
export function ComparisonCard({ comparison, wide = false, titleLevel = 3 }: ComparisonCardProps) {
  const products = comparison.products.slice(0, MAX_PHOTOS);
  const hidden = comparison.products.length - products.length;

  return (
    <article
      className={`relative flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surface transition-colors focus-within:border-brand hover:border-brand ${wide ? "md:flex-row md:items-center" : ""}`}
    >
      <div className={`relative flex shrink-0 bg-photo ${wide ? "h-40 md:h-48 md:w-1/2" : "h-44 max-sm:h-32"}`}>
        {products.map((product, index) => (
          <Fragment key={product.name}>
            {index > 0 && <span aria-hidden className="my-auto h-3/5 w-px rotate-12 bg-brand" />}
            <ProductPhoto {...product} decorative sizes="(min-width: 1024px) 220px, 50vw" className="flex-1" />
          </Fragment>
        ))}
        {hidden > 0 && (
          <span className="absolute bottom-2 right-2 rounded-md bg-panel px-1.5 py-0.5 text-xs font-semibold text-white">+{hidden}</span>
        )}
      </div>
      <div className={wide ? "p-4 md:p-8" : "p-4 max-sm:p-3"}>
        <Heading level={titleLevel} className="line-clamp-2 !text-lg max-sm:!text-base">
          <Link href={routes.comparison(comparison.slug)} className="outline-none after:absolute after:inset-0">
            {comparison.title}
          </Link>
        </Heading>
        {comparison.summary && <p className="mt-1 line-clamp-2 text-sm text-muted">{comparison.summary}</p>}
      </div>
    </article>
  );
}
