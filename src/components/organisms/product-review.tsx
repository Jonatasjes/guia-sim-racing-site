import { CollapsibleReview, Section, YouTubeEmbed } from "@/components/molecules";
import type { ProductDetail } from "@/types/product-detail";

/** Um texto até este tamanho já cabe inteiro na página: não precisa de botão para abrir. */
const SHORT_TEXT = 400;

/** Review em vídeo, em texto ou nos dois, lado a lado em telas largas. */
export function ProductReview({ id, product }: { id: string; product: ProductDetail }) {
  const { html, videoId } = product.review;
  if (!html && !videoId) return null;

  const isShort = html.replace(/<[^>]*>/g, "").length <= SHORT_TEXT;

  return (
    <Section id={id} title="Review">
      <div className={html && videoId ? "grid gap-x-10 gap-y-5 lg:grid-cols-2" : "max-w-3xl"}>
        {html && (
          <div className="min-w-0">
            {/* O HTML já vem limpo de lib/rich-text.ts. */}
            {isShort ? (
              <div className="rich-text" dangerouslySetInnerHTML={{ __html: html }} />
            ) : (
              <CollapsibleReview key={product.id} html={html} besideVideo={Boolean(videoId)} />
            )}
          </div>
        )}
        {videoId && (
          // Com o texto aberto, o vídeo acompanha a leitura. No celular, ele vem antes do texto.
          <div className="min-w-0 max-lg:order-first lg:sticky lg:top-22 lg:self-start">
            <YouTubeEmbed videoId={videoId} title={`Review: ${product.name}`} />
          </div>
        )}
      </div>
    </Section>
  );
}
