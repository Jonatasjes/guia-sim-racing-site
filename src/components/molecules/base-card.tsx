import Link from "next/link";

import { compatibilityHref } from "@/lib/routes";
import type { BaseOption } from "@/types/home";

import { ProductPhoto } from "./product-photo";

/** Base ou kit para escolher pela foto. Abre o resultado do teste de compatibilidade. */
export function BaseCard({ base }: { base: BaseOption }) {
  return (
    <article className="relative flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surface transition-colors focus-within:border-brand hover:border-brand">
      <ProductPhoto {...base} decorative sizes="(min-width: 1024px) 240px, 50vw" className="h-32 shrink-0" />
      <h3 className="p-3 text-sm font-bold">
        <Link href={compatibilityHref(base.slug)} className="outline-none after:absolute after:inset-0">
          {base.name}
        </Link>
      </h3>
    </article>
  );
}
