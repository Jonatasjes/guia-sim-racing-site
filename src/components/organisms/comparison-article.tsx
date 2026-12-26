import type { ReactNode } from "react";

import { ComparisonCard, Section } from "@/components/molecules";
import type { ComparisonCardData } from "@/types/home";

import { ComparisonSection } from "./comparison-section";

/** Um texto menor que isto deixaria um vazio ao lado das outras comparações: elas vão para o fim da página. */
const LONG_TEXT = 900;

type ComparisonArticleProps = {
  id: string;
  /** HTML já limpo por lib/rich-text.ts. Vazio quando a comparação não tem texto. */
  html: string;
  others: ComparisonCardData[];
  /** A ficha dos produtos, embaixo do texto. */
  children: ReactNode;
};

/** Texto e ficha da comparação. As outras comparações ficam ao lado de um texto longo ou, se não, no fim. */
export function ComparisonArticle({ id, html, others, children }: ComparisonArticleProps) {
  const text = html && (
    <Section id={id} title="Qual escolher?">
      <div className="rich-text max-w-3xl" dangerouslySetInnerHTML={{ __html: html }} />
    </Section>
  );

  if (html.replace(/<[^>]*>/g, "").length < LONG_TEXT) {
    return (
      <>
        {text}
        {children}
        <ComparisonSection comparisons={others} title="Outras comparações" />
      </>
    );
  }

  return (
    <div className="grid gap-10 max-sm:gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
      {text}
      <div className="min-w-0 lg:col-span-2 lg:row-start-2">{children}</div>
      {others.length > 0 && (
        <aside aria-labelledby={`${id}-outras`} className="min-w-0 self-start lg:col-start-2 lg:row-start-1 lg:sticky lg:top-22">
          <h2 id={`${id}-outras`} className="mb-4 flex min-h-11 items-center text-lg font-bold max-sm:mb-2">
            Outras comparações
          </h2>
          <ul className="grid gap-3.5 sm:max-lg:grid-cols-2">
            {others.map((comparison) => (
              <li key={comparison.slug}>
                <ComparisonCard comparison={comparison} />
              </li>
            ))}
          </ul>
        </aside>
      )}
    </div>
  );
}
