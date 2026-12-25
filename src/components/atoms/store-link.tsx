import { ExternalLink } from "lucide-react";
import type { ReactNode } from "react";

import { buttonClassName, type ButtonVariant } from "./button";

type StoreLinkProps = { href: string; variant?: ButtonVariant; className?: string; children: ReactNode };

/** Botão que abre a loja em outra aba. O "sponsored" avisa ao Google que o link pode render comissão. */
export function StoreLink({ href, variant = "primary", className = "", children }: StoreLinkProps) {
  return (
    <a href={href} target="_blank" rel="sponsored nofollow noopener" className={`${buttonClassName(variant)} ${className}`}>
      {children}
      <ExternalLink aria-hidden />
      <span className="sr-only"> (abre em outra aba)</span>
    </a>
  );
}
