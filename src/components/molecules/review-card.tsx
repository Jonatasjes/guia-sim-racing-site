import { CirclePlay, FileText } from "lucide-react";
import Link from "next/link";

import { Heading } from "@/components/atoms";
import { formatDate } from "@/lib/format";
import { routes } from "@/lib/routes";
import type { ReviewCardData } from "@/types/home";

import { ProductPhoto } from "./product-photo";

/** Tamanho do card: normal, o maior da seção ou sozinho na linha. */
export type ReviewCardSize = "default" | "featured" | "wide";

const BOX = { default: "", featured: "", wide: "md:flex-row md:items-center" };
const PHOTO = { default: "h-44 flex-auto max-sm:h-40", featured: "h-48 flex-auto lg:min-h-72", wide: "h-48 md:h-56 md:w-1/2" };
const SIZES = {
  default: "(min-width: 1024px) 420px, 100vw",
  featured: "(min-width: 1024px) 860px, 100vw",
  wide: "(min-width: 768px) 640px, 100vw",
};

type ReviewCardProps = {
  review: ReviewCardData;
  size?: ReviewCardSize;
  /** 2 quando não há um título de seção acima dos cards. */
  titleLevel?: 2 | 3;
};

/** Chamada para o review de um produto, com data e formato. */
export function ReviewCard({ review, size = "default", titleLevel = 3 }: ReviewCardProps) {
  const Icon = review.hasVideo ? CirclePlay : FileText;
  const format = review.hasVideo ? (review.hasText ? "Vídeo e texto" : "Vídeo") : "Texto";

  return (
    <article
      className={`relative flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surface transition-colors focus-within:border-brand hover:border-brand ${BOX[size]}`}
    >
      <ProductPhoto {...review} decorative sizes={SIZES[size]} className={`shrink-0 ${PHOTO[size]}`} />
      <div className={size === "wide" ? "p-4 md:p-8" : "p-4"}>
        <p className="flex items-center gap-1.5 text-xs font-medium text-muted">
          <Icon aria-hidden className="size-4" strokeWidth={1.75} />
          <span>
            {format} · <time dateTime={review.publishedAt}>{formatDate(review.publishedAt)}</time>
          </span>
        </p>
        <Heading level={titleLevel} className="mt-1 line-clamp-2 !text-lg max-sm:!text-base">
          <Link href={routes.review(review.slug)} className="outline-none after:absolute after:inset-0">
            <span className="sr-only">Review: </span>
            {review.name}
          </Link>
        </Heading>
      </div>
    </article>
  );
}
