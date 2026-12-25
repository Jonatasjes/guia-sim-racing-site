import type { ReactNode } from "react";

import { SiteFooter, SiteHeader } from "@/components/organisms";

/** Estrutura de todas as páginas do site: cabeçalho, conteúdo e rodapé. */
export function SiteTemplate({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </>
  );
}
