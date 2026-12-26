import { CircleAlert, FileText } from "lucide-react";
import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";

import { ButtonLink, Skeleton } from "@/components/atoms";
import { ReviewCard, StatePanel } from "@/components/molecules";
import { PageTemplate } from "@/components/templates";
import { getReviews } from "@/lib/reviews/queries";
import { routes } from "@/lib/routes";

const DESCRIPTION = "Análises de equipamentos de sim racing, em texto e vídeo, do mais recente para o mais antigo.";

export const metadata: Metadata = {
  title: "Reviews",
  description: DESCRIPTION,
  alternates: { canonical: routes.reviews },
};

export default function ReviewsPage() {
  return (
    <PageTemplate title="Reviews" summary={DESCRIPTION}>
      <Suspense fallback={<ReviewsSkeleton />}>
        <ReviewList />
      </Suspense>
    </PageTemplate>
  );
}

async function ReviewList() {
  // Montada na visita (com os dados em cache por alguns minutos), nunca no build.
  await connection();
  const reviews = await getReviews();

  if (!reviews) {
    return (
      <StatePanel
        icon={<CircleAlert aria-hidden strokeWidth={1.75} />}
        title="Não foi possível carregar os reviews"
        description="Tente de novo em alguns minutos."
      />
    );
  }

  if (reviews.length === 0) {
    return (
      <StatePanel
        icon={<FileText aria-hidden strokeWidth={1.75} />}
        title="Nenhum review publicado"
        description="Enquanto isso, veja a ficha e o preço de cada produto."
        actions={<ButtonLink href={routes.products}>Ver os produtos</ButtonLink>}
      />
    );
  }

  return (
    <ul className="grid gap-3.5 max-sm:gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
      {reviews.map((review) => (
        <li key={review.slug}>
          <ReviewCard review={review} titleLevel={2} />
        </li>
      ))}
    </ul>
  );
}

function ReviewsSkeleton() {
  return (
    <div role="status" aria-label="Carregando os reviews" className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }, (_, index) => (
        <Skeleton key={index} className="h-56 rounded-xl" />
      ))}
    </div>
  );
}
