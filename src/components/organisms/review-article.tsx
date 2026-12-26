import { ComparedProductCard, YouTubeEmbed } from "@/components/molecules";
import type { ProductDetail, ProductOffers } from "@/types/product-detail";

type ReviewArticleProps = {
  product: ProductDetail;
  /** Null se os preços não carregaram. */
  offers: ProductOffers | null;
};

/** Review completo, com o vídeo antes do texto. O produto avaliado fica ao lado ou, em telas menores, no fim. */
export function ReviewArticle({ product, offers }: ReviewArticleProps) {
  const { html, videoId } = product.review;

  return (
    <div className="grid gap-10 max-sm:gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
      <article className="grid min-w-0 max-w-3xl content-start gap-6">
        {videoId && <YouTubeEmbed videoId={videoId} title={`Review: ${product.name}`} />}
        {/* O HTML já vem limpo de lib/rich-text.ts. */}
        {html && <div className="rich-text min-w-0" dangerouslySetInnerHTML={{ __html: html }} />}
      </article>
      <aside aria-label="Produto avaliado" className="min-w-0 self-start lg:sticky lg:top-22">
        <ComparedProductCard product={{ ...product, imageUrl: product.imageUrls[0] ?? null }} offers={offers} />
        {offers?.best && offers.hasAffiliateLink && (
          <p className="mt-3 text-xs text-muted">Links de afiliado: podemos receber comissão, sem custo extra para você.</p>
        )}
      </aside>
    </div>
  );
}
