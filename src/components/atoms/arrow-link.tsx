import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ComponentProps } from "react";

/** Link de texto com seta (ex.: "Ver todos"). */
export function ArrowLink({ className = "", children, ...props }: ComponentProps<typeof Link>) {
  return (
    <Link
      className={`inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-brand-text hover:underline hover:underline-offset-4 ${className}`}
      {...props}
    >
      {children}
      <ArrowRight aria-hidden className="size-4" />
    </Link>
  );
}
