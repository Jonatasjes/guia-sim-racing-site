import Link from "next/link";

import { Heading } from "@/components/atoms";
import { formatCount, formatPrice } from "@/lib/format";
import { PLATFORM_LABELS } from "@/lib/products/spec-labels";
import { routes } from "@/lib/routes";
import type { SetupCardData } from "@/types/setup";

import { ProductPhoto } from "./product-photo";

const MAX_PHOTOS = 3;

type SetupCardProps = {
  setup: SetupCardData;
  /** 2 quando não há um título de seção acima dos cards. */
  titleLevel?: 2 | 3;
};

/** Setup com as fotos dos produtos e o total. O card inteiro abre a página dele. */
export function SetupCard({ setup, titleLevel = 3 }: SetupCardProps) {
  const photos = setup.items.slice(0, MAX_PHOTOS);
  const hidden = setup.items.length - photos.length;

  return (
    <article className="relative flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surface transition-colors focus-within:border-brand hover:border-brand">
      <div className="relative flex h-44 shrink-0 bg-photo max-sm:h-36">
        {photos.map((item) => (
          <ProductPhoto key={item.id} {...item} decorative sizes="(min-width: 1024px) 220px, 50vw" className="min-w-0 flex-1" />
        ))}
        {hidden > 0 && (
          <span className="absolute bottom-2 right-2 rounded-md bg-panel px-1.5 py-0.5 text-xs font-semibold text-white">+{hidden}</span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs font-semibold text-muted">{setup.platforms.map((platform) => PLATFORM_LABELS[platform]).join(" · ")}</p>
        <Heading level={titleLevel} className="mt-0.5 line-clamp-2 !text-lg max-sm:!text-base">
          <Link href={routes.setup(setup.slug)} className="outline-none after:absolute after:inset-0">
            {setup.title}
          </Link>
        </Heading>
        {setup.summary && <p className="mt-1 line-clamp-2 text-sm text-muted">{setup.summary}</p>}
        <div className="mt-auto pt-4">
          {setup.total === null ? (
            <p className="font-semibold text-muted">Total indisponível no momento</p>
          ) : (
            <p className="text-2xl font-bold tracking-[-0.03em]">{formatPrice(setup.total)}</p>
          )}
          <p className="text-xs text-muted">
            {setup.total !== null && "à vista, sem frete · "}
            {formatCount(setup.items.length, "produto", "produtos")}
          </p>
        </div>
      </div>
    </article>
  );
}
