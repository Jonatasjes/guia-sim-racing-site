import { CircleAlert } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";

import { Container, JsonLd, Skeleton } from "@/components/atoms";
import { Breadcrumb, StatePanel } from "@/components/molecules";
import { ComparedProducts, ComparisonArticle, ComparisonTable } from "@/components/organisms";
import { PageTemplate } from "@/components/templates";
import { getComparison, getOtherComparisons } from "@/lib/comparisons/queries";
import { formatDate, formatList } from "@/lib/format";
import { getOffers } from "@/lib/products/detail-queries";
import { routes } from "@/lib/routes";
import { breadcrumbData, comparisonData } from "@/lib/structured-data";

type Props = PageProps<"/comparacoes/[slug]">;

const OTHERS_COUNT = 3;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  await connection();
  const comparison = await getComparison(slug);
  if (comparison === "not-found") return { title: "Comparação não encontrada", robots: { index: false } };
  if (!comparison) return {};

  const { title, products } = comparison;
  const description = comparison.summary ?? `${formatList(products.map((product) => product.name))} lado a lado: preço e ficha técnica.`;
  const images = products.flatMap((product) => product.imageUrl ?? []).slice(0, 1);
  const url = routes.comparison(comparison.slug);

  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url, ...(images.length > 0 && { images }) } };
}

export default function ComparisonPage({ params }: Props) {
  return (
    <Suspense fallback={<ComparisonSkeleton />}>
      <Comparison params={params} />
    </Suspense>
  );
}

async function Comparison({ params }: Pick<Props, "params">) {
  const { slug } = await params;
  // Os preços mudam: a página é montada na visita (com os dados em cache por alguns minutos), nunca no build.
  await connection();
  const comparison = await getComparison(slug);
  if (comparison === "not-found") notFound();

  if (!comparison) {
    return (
      <Container className="py-16">
        <StatePanel
          icon={<CircleAlert aria-hidden strokeWidth={1.75} />}
          title="Não foi possível carregar a comparação"
          description="Tente de novo em alguns minutos."
        />
      </Container>
    );
  }

  const { title, summary, updatedAt, html, videoId, products, groups } = comparison;
  const [offers, others] = await Promise.all([
    Promise.all(products.map((product) => getOffers(product.id))),
    getOtherComparisons(comparison, OTHERS_COUNT),
  ]);
  const links = [{ href: routes.comparisons, label: "Comparações" }];

  return (
    <PageTemplate
      breadcrumb={
        <>
          <JsonLd data={comparisonData(comparison)} />
          <JsonLd data={breadcrumbData([...links, { href: routes.comparison(comparison.slug), label: title }])} />
          <Breadcrumb links={links} current={title} />
        </>
      }
      title={title}
      summary={
        <>
          {summary && <p>{summary}</p>}
          {updatedAt && (
            <p className="mt-1.5 text-sm">
              Atualizada em <time dateTime={updatedAt}>{formatDate(updatedAt)}</time>
            </p>
          )}
        </>
      }
    >
      <ComparedProducts products={products} offers={offers} />
      <ComparisonArticle id="qual-escolher" title={title} html={html} videoId={videoId} others={others}>
        <ComparisonTable key={comparison.slug} id="ficha" products={products} groups={groups} />
      </ComparisonArticle>
    </PageTemplate>
  );
}

function ComparisonSkeleton() {
  return (
    <Container className="pb-16 pt-4">
      <div role="status" aria-label="Carregando a comparação">
        <Skeleton className="h-11 w-64 max-w-full rounded-lg" />
        <Skeleton className="mb-6 mt-3 h-24 w-full max-w-3xl rounded-lg" />
        <div className="grid grid-cols-2 gap-3.5">
          <Skeleton className="h-96 rounded-xl max-sm:h-72" />
          <Skeleton className="h-96 rounded-xl max-sm:h-72" />
        </div>
      </div>
    </Container>
  );
}
