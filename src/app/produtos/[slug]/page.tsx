import { CircleAlert } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";

import { Container, JsonLd, Skeleton } from "@/components/atoms";
import { Breadcrumb, SectionNav, StatePanel } from "@/components/molecules";
import {
  BuyBox,
  ComparisonSection,
  ProductCompatibility,
  ProductGallery,
  ProductReview,
  ProductSpecs,
  ProductSummary,
  SimilarSection,
  WhereToBuySection,
} from "@/components/organisms";
import { ProductTemplate } from "@/components/templates";
import { CATEGORY_LABELS } from "@/lib/labels";
import { getProduct, getProductExtras } from "@/lib/products/detail-queries";
import { productsHref } from "@/lib/products/filters";
import { routes } from "@/lib/routes";
import { breadcrumbData, productData } from "@/lib/structured-data";

type Props = PageProps<"/produtos/[slug]">;

const SECTIONS = {
  offers: "onde-comprar",
  review: "review",
  comparisons: "comparacoes",
  specs: "ficha-tecnica",
  compatibility: "compatibilidade",
  similar: "outras-opcoes",
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  await connection();
  const product = await getProduct(slug);
  if (product === "not-found") return { title: "Produto não encontrado", robots: { index: false } };
  if (!product) return {};

  const description = `${product.name}: onde comprar mais barato, ficha técnica e o que é compatível.`;
  const [image] = product.imageUrls;

  return {
    title: product.name,
    description,
    alternates: { canonical: routes.product(product.slug) },
    openGraph: { title: product.name, description, url: routes.product(product.slug), ...(image && { images: [image] }) },
  };
}

export default function ProductPage({ params }: Props) {
  return (
    <Suspense fallback={<ProductSkeleton />}>
      <Product params={params} />
    </Suspense>
  );
}

async function Product({ params }: Pick<Props, "params">) {
  const { slug } = await params;
  // Os preços mudam: a página é montada na visita (com os dados em cache por alguns minutos), nunca no build.
  await connection();
  const product = await getProduct(slug);
  if (product === "not-found") notFound();

  if (!product) {
    return (
      <Container className="py-16">
        <StatePanel
          icon={<CircleAlert aria-hidden strokeWidth={1.75} />}
          title="Não foi possível carregar o produto"
          description="Tente de novo em alguns minutos."
        />
      </Container>
    );
  }

  const { offers, comparisons, similar, compatiblePrices } = await getProductExtras(product);
  const isKit = product.parts.length > 1;
  const specsTitle = isKit ? "O que vem no kit" : "Ficha técnica";
  // A mesma condição que faz cada seção aparecer.
  const sections = [
    { id: SECTIONS.offers, label: "Onde comprar", visible: Boolean(offers?.offers.length) },
    { id: SECTIONS.review, label: "Review", visible: Boolean(product.review.html || product.review.videoId) },
    { id: SECTIONS.comparisons, label: "Comparações", visible: comparisons.length > 0 },
    { id: SECTIONS.specs, label: specsTitle, visible: product.parts.length > 0 },
    { id: SECTIONS.compatibility, label: "Funciona com", visible: product.compatibility.length > 0 },
    { id: SECTIONS.similar, label: "Outras opções", visible: similar.length > 0 },
  ].filter((section) => section.visible);

  const links = [
    { href: routes.products, label: "Produtos" },
    { href: productsHref({ types: [product.productType] }), label: CATEGORY_LABELS[product.productType] },
  ];

  return (
    <ProductTemplate
      breadcrumb={
        <>
          <JsonLd data={productData(product, offers)} />
          <JsonLd data={breadcrumbData([...links, { href: routes.product(product.slug), label: product.name }])} />
          <Breadcrumb links={links} current={product.name} />
        </>
      }
      // A chave volta para a primeira foto ao ir de um produto para outro.
      gallery={<ProductGallery key={product.id} name={product.name} productType={product.productType} imageUrls={product.imageUrls} />}
      summary={
        <ProductSummary product={product}>
          <BuyBox data={offers} referenceUrl={product.referenceUrl} offersId={SECTIONS.offers} />
        </ProductSummary>
      }
    >
      {sections.length > 1 && <SectionNav sections={sections} />}
      <WhereToBuySection id={SECTIONS.offers} data={offers} />
      <ProductReview id={SECTIONS.review} product={product} />
      <ComparisonSection comparisons={comparisons} />
      <ProductSpecs id={SECTIONS.specs} title={specsTitle} parts={product.parts} />
      <ProductCompatibility id={SECTIONS.compatibility} slug={product.slug} groups={product.compatibility} prices={compatiblePrices} />
      <SimilarSection id={SECTIONS.similar} productType={product.productType} products={similar} />
    </ProductTemplate>
  );
}

function ProductSkeleton() {
  return (
    <Container className="pb-16 pt-4">
      <div role="status" aria-label="Carregando o produto">
        <Skeleton className="h-11 w-64 max-w-full rounded-lg" />
        <div className="mt-3 grid gap-x-10 gap-y-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
          <Skeleton className="aspect-[4/3] rounded-2xl max-sm:aspect-square" />
          <div className="grid content-start gap-5">
            <Skeleton className="h-28 rounded-xl" />
            <Skeleton className="h-56 rounded-xl" />
            <Skeleton className="h-40 rounded-xl" />
          </div>
        </div>
      </div>
    </Container>
  );
}
