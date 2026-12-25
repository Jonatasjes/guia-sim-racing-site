import { SearchX } from "lucide-react";

import { ArrowLink, ButtonLink, Heading } from "@/components/atoms";
import { ProductCard, StatePanel } from "@/components/molecules";
import { productsHref, toParams } from "@/lib/products/filters";
import { params, routes } from "@/lib/routes";
import type { ProductFilters, ProductPage } from "@/types/product";

import { MoreProducts } from "./more-products";

/** As duas primeiras linhas da grade. */
const EAGER_CARDS = 6;

/** Grade de produtos, que cresce com a rolagem, ou o aviso de que nada foi encontrado. */
export function ProductResults({ filters, results }: { filters: ProductFilters; results: ProductPage }) {
  if (results.totalCount === 0) {
    return (
      <StatePanel
        icon={<SearchX aria-hidden strokeWidth={1.75} />}
        title="Nenhum produto encontrado"
        description="Tente outro termo ou tire algum filtro."
        actions={
          <ButtonLink href={routes.products} variant="secondary">
            Ver todos os produtos
          </ButtonLink>
        }
      />
    );
  }

  return (
    <>
      <Heading level={2} className="sr-only">
        Resultados
      </Heading>
      {/* Quem chega por um link direto para uma página do meio (ex.: pelo Google) consegue ver as anteriores. */}
      {results.page > 1 && <ArrowLink href={productsHref(filters)}>Ver desde o início</ArrowLink>}
      <ul className="grid grid-cols-2 gap-3.5 max-sm:gap-2.5 md:grid-cols-3">
        {results.items.map((product, index) => (
          <li key={product.id} className="grid">
            <ProductCard product={product} eager={index < EAGER_CARDS} />
          </li>
        ))}
        <MoreProducts
          // Outros filtros são outra lista: a chave descarta o que já tinha sido carregado.
          key={productsHref(filters, results.page)}
          query={new URLSearchParams(toParams(filters)).toString()}
          pageParam={params.page}
          firstPage={results.page + 1}
          pageCount={results.pageCount}
          totalCount={results.totalCount}
          shownIds={results.items.map((product) => product.id)}
          nextHref={productsHref(filters, results.page + 1)}
        />
      </ul>
    </>
  );
}
