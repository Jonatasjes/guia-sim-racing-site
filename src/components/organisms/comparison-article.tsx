import type { ReactNode } from "react";

import { Section, YouTubeEmbed } from "@/components/molecules";
import type { ComparisonCardData } from "@/types/home";

import { ComparisonSection } from "./comparison-section";

type ComparisonArticleProps = {
  id: string;
  /** Título da comparação, usado para descrever o vídeo. */
  title: string;
  /** HTML já limpo por lib/rich-text.ts. Vazio quando a comparação não tem texto. */
  html: string;
  videoId: string | null;
  others: ComparisonCardData[];
  /** A ficha dos produtos, embaixo do texto. */
  children: ReactNode;
};

/** Texto e vídeo da comparação, a ficha dos produtos e, no fim da página, outras comparações. */
export function ComparisonArticle({ id, title, html, videoId, others, children }: ComparisonArticleProps) {
  return (
    <>
      {(html || videoId) && (
        <Section id={id} title="Qual escolher?">
          <div className={html && videoId ? "grid gap-x-10 gap-y-5 lg:grid-cols-2" : "max-w-3xl"}>
            {html && <div className="rich-text min-w-0" dangerouslySetInnerHTML={{ __html: html }} />}
            {videoId && (
              // O vídeo acompanha a leitura do texto. No celular, ele vem antes.
              <div className="min-w-0 max-lg:order-first lg:sticky lg:top-22 lg:self-start">
                <YouTubeEmbed videoId={videoId} title={`Comparação: ${title}`} />
              </div>
            )}
          </div>
        </Section>
      )}
      {children}
      <ComparisonSection comparisons={others} title="Outras comparações" />
    </>
  );
}
