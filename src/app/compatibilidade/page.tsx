import { Cable, CircleAlert } from "lucide-react";
import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";

import { ButtonLink, Skeleton } from "@/components/atoms";
import { StatePanel } from "@/components/molecules";
import { CompatibilityPanel, EquipmentList, ProductCompatibility } from "@/components/organisms";
import { PageTemplate } from "@/components/templates";
import { getCompatiblePrices, getProduct } from "@/lib/products/detail-queries";
import { getEquipment } from "@/lib/products/equipment";
import { params, routes } from "@/lib/routes";
import type { EquipmentOption } from "@/types/home";

type Props = PageProps<"/compatibilidade">;

const DESCRIPTION = "Escolha uma base, um volante, um pedal, um câmbio ou um freio de mão e veja o que funciona com ele.";

export const metadata: Metadata = {
  title: "Compatibilidade",
  description: DESCRIPTION,
  // Uma página só para o Google: o resultado de cada equipamento repete o que já está na página do produto.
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
  const [equipment, query] = await Promise.all([getEquipment(), searchParams]);

  if (!equipment) return <LoadError title="Não foi possível carregar os equipamentos" />;

  if (equipment.length === 0) {
    return (
      <StatePanel
        icon={<Cable aria-hidden strokeWidth={1.75} />}
        title="Nenhum equipamento cadastrado"
        description="Volte em breve."
        actions={<ButtonLink href={routes.home}>Ir para o início</ButtonLink>}
      />
    );
  }

  const selected = equipment.find((item) => item.slug === query[params.equipment]) ?? null;

  return (
    <>
      <CompatibilityPanel
        id="escolher"
        title="Qual equipamento você tem?"
        description="Pode ser qualquer um que você já tem ou quer comprar. Busque pelo nome, pela marca ou pelo tipo."
        options={equipment}
        placeholder="Ex.: pedal MOZA, base R5, freio de mão"
        selected={selected}
        path={routes.compatibility}
      />
      {selected ? (
        // A chave muda com o equipamento: o esqueleto aparece enquanto o novo resultado carrega.
        <Suspense key={selected.id} fallback={<ResultsSkeleton />}>
          <Results equipment={selected} />
        </Suspense>
      ) : (
        <EquipmentList equipment={equipment} category={query[params.type]} />
      )}
    </>
  );
}

async function Results({ equipment }: { equipment: EquipmentOption }) {
  const [product, prices] = await Promise.all([getProduct(equipment.slug), getCompatiblePrices(equipment.id)]);

  if (!product || product === "not-found") return <LoadError title="Não foi possível verificar a compatibilidade" />;

  if (product.compatibility.length === 0) {
    return (
      <StatePanel
        icon={<Cable aria-hidden strokeWidth={1.75} />}
        title="Ainda não temos compatibilidades cadastradas"
        description={`Não sabemos dizer o que funciona com ${equipment.name}. Confira no site do fabricante antes de comprar.`}
        actions={
          <ButtonLink href={routes.product(equipment.slug)} variant="secondary">
            Ver o produto
          </ButtonLink>
        }
      />
    );
  }

  return (
    <ProductCompatibility
      id="resultado"
      title="Produtos compatíveis"
      slug={equipment.slug}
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
    <div role="status" aria-label="Carregando os equipamentos" className="grid gap-10">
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
