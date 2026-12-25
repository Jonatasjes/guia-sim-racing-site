import { Section, YouTubeEmbed } from "@/components/molecules";
import type { ProductDetail } from "@/types/product-detail";

/** Review em vídeo, em texto ou nos dois. */
export function ProductReview({ id, product }: { id: string; product: ProductDetail }) {
  const { html, videoId } = product.review;
  if (!html && !videoId) return null;

  return (
    <Section id={id} title="Review">
      <div className="grid max-w-3xl gap-6">
        {videoId && <YouTubeEmbed videoId={videoId} title={`Review: ${product.name}`} />}
        {/* O HTML já vem limpo de lib/rich-text.ts. */}
        {html && <div className="rich-text" dangerouslySetInnerHTML={{ __html: html }} />}
      </div>
    </Section>
  );
}
