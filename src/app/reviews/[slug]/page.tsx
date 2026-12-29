import { CircleAlert } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";

import { Container, JsonLd, Skeleton } from "@/components/atoms";
import { Breadcrumb, StatePanel } from "@/components/molecules";
import { OtherReviews, ReviewArticle } from "@/components/organisms";
import { PageTemplate } from "@/components/templates";
import { toExcerpt } from "@/lib/excerpt";
import { formatDate } from "@/lib/format";
import { getOffers, getProduct } from "@/lib/products/detail-queries";
import { getReviews, pickOtherReviews } from "@/lib/reviews/queries";
import { routes } from "@/lib/routes";
import { breadcrumbData, reviewData } from "@/lib/structured-data";

type Props = PageProps<"/reviews/[slug]">;

const OTHERS_COUNT = 3;

/** Produto que tem review, pelo endereço dele. Null se a API não responder. */
async function getReviewedProduct(slug: string) {
  const product = await getProduct(slug);
  if (!product || product === "not-found") return product;

  return product.review.html || product.review.videoId ? product : "not-found";
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  await connection();
  const product = await getReviewedProduct(slug);
  if (product === "not-found") return { title: "Review não encontrado", robots: { index: false } };
  if (!product) return {};

  const title = `Review: ${product.name}`;
  const description = toExcerpt(product.review.html) || `Review em vídeo: ${product.name}.`;
  const url = routes.review(product.slug);
  const [image] = product.imageUrls;

  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url, ...(image && { images: [image] }) } };
}

export default function ReviewPage({ params }: Props) {
  return (
    <Suspense fallback={<ReviewSkeleton />}>
      <Review params={params} />
    </Suspense>
  );
}

async function Review({ params }: Pick<Props, "params">) {
  const { slug } = await params;
  // Os preços mudam: a página é montada na visita (com os dados em cache por alguns minutos), nunca no build.
  await connection();
  const product = await getReviewedProduct(slug);
  if (product === "not-found") notFound();

  if (!product) {
    return (
      <Container className="py-16">
        <StatePanel
          icon={<CircleAlert aria-hidden strokeWidth={1.75} />}
          title="Não foi possível carregar o review"
          description="Tente de novo em alguns minutos."
        />
      </Container>
    );
  }

  const [offers, reviews] = await Promise.all([getOffers(product.id), getReviews()]);
  // A data só vem na lista de reviews. Sem ela, a página abre do mesmo jeito.
  const publishedAt = reviews?.find((review) => review.slug === product.slug)?.publishedAt;
  const links = [{ href: routes.reviews, label: "Reviews" }];

  return (
    <PageTemplate
      breadcrumb={
        <>
          <JsonLd data={reviewData(product, publishedAt)} />
          <JsonLd data={breadcrumbData([...links, { href: routes.review(product.slug), label: product.name }])} />
          <Breadcrumb links={links} current={product.name} />
        </>
      }
      title={`Review: ${product.name}`}
      summary={
        publishedAt && (
          <p className="text-sm">
            Publicado em <time dateTime={publishedAt}>{formatDate(publishedAt)}</time>
          </p>
        )
      }
    >
      <ReviewArticle product={product} offers={offers} />
      <OtherReviews reviews={pickOtherReviews(reviews ?? [], product, OTHERS_COUNT)} />
    </PageTemplate>
  );
}

function ReviewSkeleton() {
  return (
    <Container className="pb-16 pt-4">
      <div role="status" aria-label="Carregando o review">
        <Skeleton className="h-11 w-64 max-w-full rounded-lg" />
        <Skeleton className="mb-6 mt-3 h-20 w-full max-w-3xl rounded-lg" />
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px]">
          <Skeleton className="h-96 max-w-3xl rounded-xl" />
          <Skeleton className="h-80 rounded-xl" />
        </div>
      </div>
    </Container>
  );
}
