import { ChevronRight } from "lucide-react";
import Link from "next/link";

type BreadcrumbProps = {
  links: { href: string; label: string }[];
  /** Página atual, sem link. */
  current: string;
};

/** Caminho até a página, para voltar à lista ou à categoria. */
export function Breadcrumb({ links, current }: BreadcrumbProps) {
  return (
    <nav aria-label="Você está em">
      <ol className="flex min-w-0 items-center gap-1.5 text-sm text-muted">
        {links.map((link) => (
          <li key={link.href} className="flex shrink-0 items-center gap-1.5">
            <Link href={link.href} className="flex min-h-11 items-center hover:text-foreground hover:underline">
              {link.label}
            </Link>
            <ChevronRight aria-hidden className="size-4" />
          </li>
        ))}
        <li aria-current="page" className="truncate">
          {current}
        </li>
      </ol>
    </nav>
  );
}
