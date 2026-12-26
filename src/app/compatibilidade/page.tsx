import { Cable, CircleAlert } from "lucide-react";
import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";

import { ButtonLink, Skeleton } from "@/components/atoms";
import { StatePanel } from "@/components/molecules";
import { BaseList, CompatibilityPanel, ProductCompatibility } from "@/components/organisms";
import { PageTemplate } from "@/components/templates";
import { getBases } from "@/lib/home/queries";
import { getCompatiblePrices, getProduct } from "@/lib/products/detail-queries";
import { params, routes } from "@/lib/routes";
import type { BaseOption } from "@/types/home";

type Props = PageProps<"/compatibilidade">;

const DESCRIPTION = "Veja quais volantes, pedais, câmbios e acessórios funcionam com a base ou o kit que você já tem.";

export const metadata: Metadata = {
  title: "Compatibilidade",
  description: DESCRIPTION,
  // Uma página só para o Google: o resultado de cada base repete o que já está na página do produto.
  alternates: { canonical: routes.compatibility },
};

export default function CompatibilityPage({ searchParams }: Props) {
  return (
    <PageTemplate title="Compatibilidade" summary={DESCRIPTION}>
      <Suspense fallback={<CompatibilitySkeleton />}>
        <Compatibility searchParams={searchParams} />
      </Suspense>
    </PageTemplate>
  );
}

async function Compatibility({ searchParams }: Pick<Props, "searchParams">) {
  // Os preços mudam: a página é montada na visita (com os dados em cache por alguns minutos), nunca no build.
  await connection();
  const [bases, query] = await Promise.all([getBases(), searchParams]);

  if (!bases) return <LoadError title="Não foi possível carregar as bases" />;

  if (bases.length === 0) {
    return (
      <StatePanel
        icon={<Cable aria-hidden strokeWidth={1.75} />}
        title="Nenhuma base cadastrada"
        description="Enquanto isso, veja a ficha e o preço de cada produto."
        actions={<ButtonLink href={routes.products}>Ver os produtos</ButtonLink>}
      />
    );
  }

  const selected = bases.find((base) => base.slug === query[params.base]) ?? null;

  return (
    <>
      <CompatibilityPanel
        id="escolher"
        title="Qual é a sua base?"
        description="Busque pelo nome da base ou do kit que você tem ou quer comprar."
        bases={bases}
        selected={selected}
        path={routes.compatibility}
      />
      {selected ? (
        // A chave muda com a base: o esqueleto aparece enquanto o novo resultado carrega.
        <Suspense key={selected.id} fallback={<ResultsSkeleton />}>
          <Results base={selected} />
        </Suspense>
      ) : (
        <BaseList bases={bases} />
      )}
    </>
  );
}

async function Results({ base }: { base: BaseOption }) {
  const [product, prices] = await Promise.all([getProduct(base.slug), getCompatiblePrices(base.id)]);

  if (!product || product === "not-found") return <LoadError title="Não foi possível verificar a compatibilidade" />;

  if (product.compatibility.length === 0) {
    return (
      <StatePanel
        icon={<Cable aria-hidden strokeWidth={1.75} />}
        title="Ainda não temos compatibilidades cadastradas"
        description={`Não sabemos dizer o que funciona com ${base.name}. Confira no site do fabricante antes de comprar.`}
        actions={
          <ButtonLink href={routes.product(base.slug)} variant="secondary">
            Ver o produto
          </ButtonLink>
        }
      />
    );
  }

  return (
    <ProductCompatibility
      id="resultado"
      title={`Funciona com ${base.name}`}
      slug={base.slug}
      groups={product.compatibility}
      prices={prices}
      showAll
    />
  );
}

function LoadError({ title }: { title: string }) {
  return (
    <StatePanel icon={<CircleAlert aria-hidden strokeWidth={1.75} />} title={title} description="Tente de novo em alguns minutos." />
  );
}

function CompatibilitySkeleton() {
  return (
    <div role="status" aria-label="Carregando as bases" className="grid gap-10">
      <Skeleton className="h-60 rounded-2xl" />
      <Skeleton className="h-72 rounded-xl" />
    </div>
  );
}

function ResultsSkeleton() {
  return (
    <div role="status" aria-label="Verificando a compatibilidade" className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: 6 }, (_, index) => (
        <Skeleton key={index} className="h-28 rounded-xl" />
      ))}
    </div>
  );
}
