import { ArrowLink } from "@/components/atoms";
import { ReviewCard, Section } from "@/components/molecules";
import { routes } from "@/lib/routes";
import type { ReviewCardData } from "@/types/home";

// Uma coluna por card, para a linha ficar sempre cheia.
const COLUMNS: Record<number, string> = { 1: "", 2: "sm:grid-cols-2" };

/** Outros reviews, no fim da página de um review. */
export function OtherReviews({ reviews }: { reviews: ReviewCardData[] }) {
  if (reviews.length === 0) return null;

  return (
    <Section id="outros-reviews" title="Outros reviews" action={<ArrowLink href={routes.reviews}>Ver todos</ArrowLink>}>
      <ul className={`grid gap-3.5 max-sm:gap-2.5 ${COLUMNS[reviews.length] ?? "sm:grid-cols-2 lg:grid-cols-3"}`}>
        {reviews.map((review) => (
          <li key={review.slug}>
            <ReviewCard review={review} size={reviews.length === 1 ? "wide" : "default"} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
