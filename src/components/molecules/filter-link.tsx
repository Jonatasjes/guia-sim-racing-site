import Link from "next/link";
import type { ReactNode } from "react";

/** Opção de filtro que é um link. Marcada quando é a da página atual. */
export function FilterLink({ href, active = false, children }: { href: string; active?: boolean; children: ReactNode }) {
  return (
    <Link
      href={href}
      scroll={false}
      aria-current={active ? "true" : undefined}
      className={`flex min-h-11 items-center whitespace-nowrap rounded-lg border px-3.5 text-sm font-semibold transition-colors ${
        active ? "border-brand bg-brand text-white" : "border-line bg-surface hover:border-brand"
      }`}
    >
      {children}
    </Link>
  );
}
