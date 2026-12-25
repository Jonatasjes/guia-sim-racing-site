import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { Heading } from "@/components/atoms";
import { formatCount } from "@/lib/format";
import { LEVELS } from "@/lib/labels";
import { productsHref } from "@/lib/products/filters";
import type { TargetLevel } from "@/types/product";

/** Atalho para os produtos indicados a um nível de experiência. */
export function LevelLink({ level, count }: { level: TargetLevel; count: number }) {
  const { label, description } = LEVELS[level];

  return (
    <Link
      href={productsHref({ levels: [level] })}
      className="flex h-full snap-start flex-col rounded-xl border border-line bg-surface p-4 transition-colors hover:border-brand max-lg:w-60"
    >
      <Heading level={3}>{label}</Heading>
      <p className="mt-1 text-sm text-muted">{description}</p>
      <span className="mt-auto flex items-center gap-1.5 pt-4 text-sm font-semibold text-brand-text">
        {formatCount(count, "produto", "produtos")}
        <ArrowRight aria-hidden className="size-4" />
      </span>
    </Link>
  );
}
