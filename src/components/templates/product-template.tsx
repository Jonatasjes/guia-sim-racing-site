import type { ReactNode } from "react";

import { Container } from "@/components/atoms";

type ProductTemplateProps = {
  breadcrumb: ReactNode;
  gallery: ReactNode;
  summary: ReactNode;
  /** Atalhos e seções abaixo do topo. */
  children: ReactNode;
};

/** Estrutura da página do produto: fotos e resumo lado a lado e, embaixo, as seções. */
export function ProductTemplate({ breadcrumb, gallery, summary, children }: ProductTemplateProps) {
  return (
    <Container className="pb-16 pt-4 max-sm:pt-2">
      {breadcrumb}
      <div className="mt-3 grid gap-x-10 gap-y-6 max-sm:mt-1 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        {gallery}
        {summary}
      </div>
      <div className="mt-10 grid gap-10 max-sm:mt-8 max-sm:gap-8">{children}</div>
    </Container>
  );
}
