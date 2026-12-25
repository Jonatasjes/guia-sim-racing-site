import { ArrowLink } from "@/components/atoms";
import { ReviewCard, Section } from "@/components/molecules";
import { routes } from "@/lib/routes";
import type { ReviewCardData } from "@/types/home";

/** Reviews mais novos. A partir de 3, o mais recente aparece maior; no celular vão só 3. */
export function ReviewSection({ reviews }: { reviews: ReviewCardData[] }) {
  if (reviews.length === 0) return null;

  // Só quantidades que fecham as linhas da grade: o destaque ocupa 4 espaços de 3 colunas.
  const shown = reviews.slice(0, reviews.length >= 6 ? 6 : 3);
  const hasFeatured = shown.length >= 3;
  const columns = hasFeatured ? "sm:grid-cols-2 lg:grid-cols-3" : shown.length === 2 ? "sm:grid-cols-2" : "";

  return (
    <Section id="reviews" title="Reviews recentes" action={<ArrowLink href={routes.reviews}>Ver todos</ArrowLink>}>
      <ul className={`grid gap-3.5 max-sm:gap-2.5 ${columns}`}>
        {shown.map((review, index) => (
          <li key={review.slug} className={hasFeatured && index === 0 ? "sm:col-span-2 lg:row-span-2" : "max-sm:nth-[n+4]:hidden"}>
            <ReviewCard review={review} size={shown.length === 1 ? "wide" : hasFeatured && index === 0 ? "featured" : "default"} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
