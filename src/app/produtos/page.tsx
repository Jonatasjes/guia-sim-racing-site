import { CircleAlert } from "lucide-react";
import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";

import { ButtonLink, Container, Skeleton } from "@/components/atoms";
import { ActiveFilterList, SearchForm, StatePanel } from "@/components/molecules";
import { ProductFiltersPanel, ProductResults } from "@/components/organisms";
import { ListingTemplate } from "@/components/templates";
import { formatCount } from "@/lib/format";
import { toFilterOptions } from "@/lib/products/filter-options";
import { activeFilters, EMPTY_FILTERS, listingTitle, parseFilters, parsePage, productsHref, toParams } from "@/lib/products/filters";
import { getProductListing } from "@/lib/products/queries";
import { routes } from "@/lib/routes";

type Props = PageProps<"/produtos">;

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const query = await searchParams;
  const filters = parseFilters(query);
  const page = parsePage(query);
  // Só a listagem inteira e cada categoria vão para o Google; combinações de filtros repetiriam as mesmas páginas.
  const isMainListing = toParams(filters).length === filters.types.length && filters.types.length <= 1;

  return {
    title: page > 1 ? `${listingTitle(filters)} (página ${page})` : listingTitle(filters),
    description: "Bases, volantes, pedais, câmbios e kits de sim racing, com o melhor preço de cada um.",
    ...(isMainListing ? { alternates: { canonical: productsHref(filters, page) } } : { robots: { index: false, follow: true } }),
  };
}

export default function ProductsPage({ searchParams }: Props) {
  return (
    <Suspense fallback={<ListingSkeleton />}>
      <ProductListing searchParams={searchParams} />
    </Suspense>
  );
}

async function ProductListing({ searchParams }: Pick<Props, "searchParams">) {
  // Os preços mudam: a página é montada na visita (com os dados em cache por alguns minutos), nunca no build.
  await connection();
  const query = await searchParams;
  const filters = parseFilters(query);
  const listing = await getProductListing(filters, parsePage(query));

  if (listing.status === "unknown-compatible") {
    return (
      <Message
        title="Produto não encontrado"
        description="O produto que você escolheu para testar a compatibilidade não está mais no catálogo."
        href={productsHref({ ...filters, compatibleWith: null })}
      />
    );
  }

  if (listing.status === "error") {
    return <Message title="Não foi possível carregar os produtos" description="Tente de novo em alguns minutos." />;
  }

  const { catalog, results } = listing;
  const active = activeFilters(filters, listing.compatibleName);

  return (
    <ListingTemplate
      title={listingTitle(filters)}
      summary={formatCount(results.totalCount, "produto", "produtos")}
      search={<SearchForm defaultValue={filters.search} keep={toParams({ ...filters, search: "" })} />}
      filters={
        <ProductFiltersPanel filters={filters} options={toFilterOptions(catalog)} totalCount={results.totalCount} activeCount={active.length} />
      }
    >
      <ActiveFilterList filters={active} clearHref={productsHref({ ...EMPTY_FILTERS, search: filters.search })} />
      <ProductResults filters={filters} results={results} />
    </ListingTemplate>
  );
}

function Message({ title, description, href }: { title: string; description: string; href?: string }) {
  return (
    <Container className="py-16">
      <StatePanel
        icon={<CircleAlert aria-hidden strokeWidth={1.75} />}
        title={title}
        description={description}
        actions={
          <ButtonLink href={href ?? routes.home} variant="secondary">
            {href ? "Ver os produtos" : "Voltar ao início"}
          </ButtonLink>
        }
      />
    </Container>
  );
}

function ListingSkeleton() {
  return (
    <Container className="pb-16 pt-8 max-sm:pt-6">
      <div role="status" aria-label="Carregando os produtos">
        <Skeleton className="mb-6 h-14 w-72 max-w-full rounded-lg" />
        <div className="grid gap-6 lg:grid-cols-[248px_minmax(0,1fr)]">
          <Skeleton className="h-[560px] rounded-xl max-lg:h-11" />
          <div className="grid grid-cols-2 gap-3.5 md:grid-cols-3">
            {Array.from({ length: 6 }, (_, index) => (
              <Skeleton key={index} className="h-96 rounded-xl" />
            ))}
          </div>
        </div>
      </div>
    </Container>
  );
}
