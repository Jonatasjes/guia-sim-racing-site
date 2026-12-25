import Link from "next/link";

import { CategoryIcon } from "@/components/atoms";
import { formatCount } from "@/lib/format";
import { CATEGORY_LABELS } from "@/lib/labels";
import { productsHref } from "@/lib/products/filters";
import type { ProductType } from "@/types/product";

/** Atalho para os produtos de uma categoria. */
export function CategoryLink({ type, count }: { type: ProductType; count: number }) {
  return (
    <Link
      href={productsHref({ types: [type] })}
      className="flex h-full min-w-36 snap-start flex-col rounded-xl border border-line bg-surface px-4 py-3.5 transition-colors hover:border-brand"
    >
      <CategoryIcon type={type} className="mb-2 size-6 text-muted" />
      <span className="font-semibold">{CATEGORY_LABELS[type]}</span>
      <span className="text-xs text-muted">{formatCount(count, "produto", "produtos")}</span>
    </Link>
  );
}
