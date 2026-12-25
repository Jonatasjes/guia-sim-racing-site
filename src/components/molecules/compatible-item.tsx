import Link from "next/link";

import { routes } from "@/lib/routes";
import type { CompatibleItem as CompatibleItemData } from "@/types/product-detail";

import { ProductPhoto } from "./product-photo";

/** Produto que funciona com o da página, com o que é preciso saber antes de comprar. */
export function CompatibleItem({ item }: { item: CompatibleItemData }) {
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
            {use.notes && <p className="mt-1.5 text-muted">{use.notes}</p>}
          </div>
        ))}
      </div>
    </article>
  );
}
