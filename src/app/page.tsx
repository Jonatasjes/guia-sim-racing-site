import { CircleAlert } from "lucide-react";
import { connection } from "next/server";
import { Suspense } from "react";

import { Container, JsonLd, Skeleton } from "@/components/atoms";
import { StatePanel } from "@/components/molecules";
import { CategoryNav, CompatibilityChecker, ComparisonSection, HomeHero, LevelSection, OfferSection, ReviewSection, SetupSection } from "@/components/organisms";
import { getHome } from "@/lib/home/queries";
import { getSetups } from "@/lib/setups/queries";
import { siteData } from "@/lib/structured-data";

export default function HomePage({ searchParams }: PageProps<"/">) {
  return (
    <>
      <JsonLd data={siteData()} />
      <HomeHero />
      <Container className="grid gap-10 pb-16 pt-7 max-sm:gap-8 max-sm:pt-6">
        <Suspense fallback={<HomeSkeleton />}>
          <HomeSections searchParams={searchParams} />
        </Suspense>
      </Container>
    </>
  );
}

/** Cada seção some sozinha quando não tem conteúdo. */
async function HomeSections({ searchParams }: Pick<PageProps<"/">, "searchParams">) {
  // Os preços mudam: a página é montada na visita (com os dados em cache por alguns minutos), nunca no build.
  await connection();
  const [home, setups] = await Promise.all([getHome(), getSetups()]);

  if (!home) {
    return (
      <StatePanel
        icon={<CircleAlert aria-hidden strokeWidth={1.75} />}
        title="Não foi possível carregar os produtos"
        description="Tente de novo em alguns minutos."
      />
    );
  }

  return (
    <>
      <CategoryNav categories={home.categories} />
      <SetupSection setups={setups ?? []} />
      <CompatibilityChecker searchParams={searchParams} />
      <OfferSection products={home.offers} />
      <ComparisonSection comparisons={home.comparisons} />
      <ReviewSection reviews={home.reviews} />
      <LevelSection levels={home.levels} />
    </>
  );
}

function HomeSkeleton() {
  return (
    <div role="status" aria-label="Carregando a página" className="grid gap-10">
      <Skeleton className="h-36 rounded-xl" />
      <Skeleton className="h-60 rounded-2xl" />
      <div className="grid grid-cols-4 gap-3.5 max-lg:grid-cols-2">
        {Array.from({ length: 4 }, (_, index) => (
          <Skeleton key={index} className="h-96 rounded-xl" />
        ))}
      </div>
    </div>
  );
}
