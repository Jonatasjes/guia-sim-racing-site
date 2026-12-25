"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { Button, buttonClassName, Skeleton } from "@/components/atoms";
import { ProductCard } from "@/components/molecules";
import type { ProductCardData, ProductPage } from "@/types/product";

type MoreProductsProps = {
  /** Parâmetros dos filtros (ex.: "tipo=bases&marca=Moza"). */
  query: string;
  /** Primeira página que ainda não está na tela. */
  firstPage: number;
  pageCount: number;
  totalCount: number;
  /** Produtos que já estão na tela, para não repetir se o catálogo mudar no meio da rolagem. */
  shownIds: string[];
  /** Endereço da próxima página: a rolagem dispensa o link, mas o Google e quem está sem JavaScript usam. */
  nextHref: string;
  /** Parâmetro da página. */
  pageParam: string;
};

// Começa a buscar antes de a pessoa chegar ao fim, para ela quase não ver o carregamento.
const LOAD_AHEAD = "600px";

/** Continuação da grade: carrega as próximas páginas conforme a rolagem. Fica dentro do <ul> da listagem. */
export function MoreProducts({ query, firstPage, pageCount, totalCount, shownIds, nextHref, pageParam }: MoreProductsProps) {
  const [items, setItems] = useState<ProductCardData[]>([]);
  const [nextPage, setNextPage] = useState(firstPage);
  const [failed, setFailed] = useState(false);
  const loading = useRef(false);
  const endRef = useRef<HTMLLIElement>(null);
  const hasMore = nextPage <= pageCount;

  const load = useCallback(async () => {
    if (loading.current) return;
    loading.current = true;
    setFailed(false);

    try {
      const response = await fetch(`/api/produtos?${query}${query && "&"}${pageParam}=${nextPage}`);
      if (!response.ok) throw new Error(`Resposta ${response.status}`);
      const page: ProductPage = await response.json();

      setItems((current) => {
        const seen = new Set([...shownIds, ...current.map((item) => item.id)]);
        return [...current, ...page.items.filter((item) => !seen.has(item.id))];
      });
      setNextPage(nextPage + 1);
    } catch {
      // Para de tentar sozinho: a pessoa decide pelo botão.
      setFailed(true);
    } finally {
      loading.current = false;
    }
  }, [nextPage, pageParam, query, shownIds]);

  // Cada página carregada recria o observador, que avisa de novo se o fim ainda estiver por perto.
  useEffect(() => {
    if (!hasMore || failed || !endRef.current) return;

    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && load(), { rootMargin: LOAD_AHEAD });
    observer.observe(endRef.current);
    return () => observer.disconnect();
  }, [failed, hasMore, load]);

  return (
    <>
      {items.map((product) => (
        <li key={product.id} className="grid">
          <ProductCard product={product} />
        </li>
      ))}
      {hasMore && !failed && (
        <>
          <li ref={endRef} className="grid">
            <Skeleton className="min-h-80 rounded-xl" />
          </li>
          <li aria-hidden className="grid">
            <Skeleton className="min-h-80 rounded-xl" />
          </li>
          <li aria-hidden className="grid max-md:hidden">
            <Skeleton className="min-h-80 rounded-xl" />
          </li>
          <li className="col-span-full flex justify-center py-2">
            <a
              href={nextHref}
              onClick={(event) => {
                event.preventDefault();
                load();
              }}
              className={buttonClassName("secondary")}
            >
              Ver mais produtos
            </a>
          </li>
        </>
      )}
      {failed && (
        <li className="col-span-full grid justify-items-center gap-3 py-6 text-center">
          <p role="alert" className="text-muted">
            Não foi possível carregar mais produtos.
          </p>
          <Button variant="secondary" onClick={load}>
            Tentar de novo
          </Button>
        </li>
      )}
      <li role="status" className="sr-only">
        {items.length > 0 && `Mostrando ${shownIds.length + items.length} de ${totalCount} produtos`}
      </li>
    </>
  );
}
