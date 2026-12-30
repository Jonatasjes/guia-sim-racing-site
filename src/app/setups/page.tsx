import { CircleAlert, Layers } from "lucide-react";
import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";

import { ButtonLink, Skeleton } from "@/components/atoms";
import { SetupCard, StatePanel } from "@/components/molecules";
import { SetupFilters } from "@/components/organisms";
import { PageTemplate } from "@/components/templates";
import { routes } from "@/lib/routes";
import { filterSetups, parseSetupFilters, setupsHref, setupsTitle } from "@/lib/setups/filters";
import { getSetups } from "@/lib/setups/queries";

type Props = PageProps<"/setups">;

const DESCRIPTION = "Conjuntos de sim racing escolhidos por nós, com o que comprar, onde e quanto custa no total hoje.";

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const filters = parseSetupFilters(await searchParams);

  return {
    title: setupsTitle(filters),
    description: DESCRIPTION,
    // Um filtro só ("até R$ 3 mil", "para PS5") é uma busca comum no Google; os dois juntos repetiriam as mesmas páginas.
    ...(filters.budget && filters.platform
      ? { robots: { index: false, follow: true } }
      : { alternates: { canonical: setupsHref(filters) } }),
  };
}

export default function SetupsPage({ searchParams }: Props) {
  return (
    <Suspense
      fallback={
        <PageTemplate title="Setups prontos" summary={DESCRIPTION}>
          <SetupsSkeleton />
        </PageTemplate>
      }
    >
      <Setups searchParams={searchParams} />
    </Suspense>
  );
}

async function Setups({ searchParams }: Pick<Props, "searchParams">) {
  // Os preços mudam: a página é montada na visita (com os dados em cache por alguns minutos), nunca no build.
  await connection();
  const filters = parseSetupFilters(await searchParams);
  const setups = await getSetups();

  return (
    <PageTemplate title={setupsTitle(filters)} summary={DESCRIPTION}>
      {!setups ? (
        <StatePanel
          icon={<CircleAlert aria-hidden strokeWidth={1.75} />}
          title="Não foi possível carregar os setups"
          description="Tente de novo em alguns minutos."
        />
      ) : setups.length === 0 ? (
        <StatePanel
          icon={<Layers aria-hidden strokeWidth={1.75} />}
          title="Nenhum setup publicado"
          description="Enquanto isso, veja os produtos por orçamento e plataforma."
          actions={<ButtonLink href={routes.products}>Ver os produtos</ButtonLink>}
        />
      ) : (
        <SetupResults setups={setups} filters={filters} />
      )}
    </PageTemplate>
  );
}

function SetupResults({ setups, filters }: { setups: NonNullable<Awaited<ReturnType<typeof getSetups>>>; filters: ReturnType<typeof parseSetupFilters> }) {
  const results = filterSetups(setups, filters);

  return (
    <div className="grid min-w-0 gap-6">
      <SetupFilters setups={setups} filters={filters} />
      {results.length === 0 ? (
        <StatePanel
          icon={<Layers aria-hidden strokeWidth={1.75} />}
          title="Nenhum setup com esses filtros"
          description="Tente um orçamento maior ou outra plataforma."
          actions={<ButtonLink href={routes.setups}>Ver todos os setups</ButtonLink>}
        />
      ) : (
        <ul className="grid gap-3.5 max-sm:gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((setup) => (
            <li key={setup.slug}>
              <SetupCard setup={setup} titleLevel={2} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function SetupsSkeleton() {
  return (
    <div role="status" aria-label="Carregando os setups" className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 3 }, (_, index) => (
        <Skeleton key={index} className="h-80 rounded-xl" />
      ))}
    </div>
  );
}
