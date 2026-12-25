import type { ReactNode } from "react";

import { Container, Heading } from "@/components/atoms";

type ListingTemplateProps = {
  title: string;
  /** Resumo ao lado do título (ex.: "37 produtos"). */
  summary?: string;
  search: ReactNode;
  filters: ReactNode;
  children: ReactNode;
};

/** Estrutura das listagens: título e busca no topo, filtros à esquerda e resultados à direita. */
export function ListingTemplate({ title, summary, search, filters, children }: ListingTemplateProps) {
  return (
    <Container className="pb-16 pt-8 max-sm:pt-6">
      <div className="mb-6 flex items-end justify-between gap-x-10 gap-y-4 max-lg:flex-col max-lg:items-stretch max-sm:mb-4">
        <div className="min-w-0">
          <Heading level={1} className="break-words">
            {title}
          </Heading>
          {summary && (
            <p role="status" className="mt-1.5 text-muted">
              {summary}
            </p>
          )}
        </div>
        <div className="w-full shrink-0 lg:max-w-md">{search}</div>
      </div>
      <div className="grid gap-x-6 gap-y-4 lg:grid-cols-[248px_minmax(0,1fr)]">
        {filters}
        <div className="min-w-0">{children}</div>
      </div>
    </Container>
  );
}
