import type { ReactNode } from "react";

import { Container, Heading } from "@/components/atoms";

type PageTemplateProps = {
  breadcrumb?: ReactNode;
  title: string;
  /** Frase abaixo do título. */
  summary?: ReactNode;
  children: ReactNode;
};

/** Página com título no topo e o conteúdo embaixo, em blocos. */
export function PageTemplate({ breadcrumb, title, summary, children }: PageTemplateProps) {
  return (
    <Container className={`pb-16 ${breadcrumb ? "pt-4 max-sm:pt-2" : "pt-8 max-sm:pt-6"}`}>
      {breadcrumb}
      <div className={`mb-6 max-w-4xl max-sm:mb-4 ${breadcrumb ? "mt-3 max-sm:mt-1" : ""}`}>
        <Heading level={1} className="text-balance break-words max-sm:!text-3xl">
          {title}
        </Heading>
        {summary && <div className="mt-2.5 text-lg text-muted max-sm:text-base">{summary}</div>}
      </div>
      <div className="grid gap-10 max-sm:gap-8">{children}</div>
    </Container>
  );
}
