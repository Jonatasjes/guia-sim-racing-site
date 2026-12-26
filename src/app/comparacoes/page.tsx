import { CircleAlert, Scale } from "lucide-react";
import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";

import { ButtonLink, Skeleton } from "@/components/atoms";
import { ComparisonCard, StatePanel } from "@/components/molecules";
import { PageTemplate } from "@/components/templates";
import { getComparisons } from "@/lib/comparisons/queries";
import { routes } from "@/lib/routes";

const DESCRIPTION = "Equipamentos de sim racing lado a lado, com preço, ficha técnica e qual vale mais a pena.";

export const metadata: Metadata = {
  title: "Comparações",
  description: DESCRIPTION,
  alternates: { canonical: routes.comparisons },
};

export default function ComparisonsPage() {
  return (
    <PageTemplate title="Comparações" summary={DESCRIPTION}>
      <Suspense fallback={<ComparisonsSkeleton />}>
        <ComparisonList />
      </Suspense>
    </PageTemplate>
  );
}

async function ComparisonList() {
  // Montada na visita (com os dados em cache por alguns minutos), nunca no build.
  await connection();
  const comparisons = await getComparisons();

  if (!comparisons) {
    return (
      <StatePanel
        icon={<CircleAlert aria-hidden strokeWidth={1.75} />}
        title="Não foi possível carregar as comparações"
        description="Tente de novo em alguns minutos."
      />
    );
  }

  if (comparisons.length === 0) {
    return (
      <StatePanel
        icon={<Scale aria-hidden strokeWidth={1.75} />}
        title="Nenhuma comparação publicada"
        description="Enquanto isso, veja a ficha e o preço de cada produto."
        actions={<ButtonLink href={routes.products}>Ver os produtos</ButtonLink>}
      />
    );
  }

  return (
    <ul className="grid gap-3.5 max-sm:gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
      {comparisons.map((comparison) => (
        <li key={comparison.slug}>
          <ComparisonCard comparison={comparison} titleLevel={2} />
        </li>
      ))}
    </ul>
  );
}

function ComparisonsSkeleton() {
  return (
    <div role="status" aria-label="Carregando as comparações" className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }, (_, index) => (
        <Skeleton key={index} className="h-56 rounded-xl" />
      ))}
    </div>
  );
}
