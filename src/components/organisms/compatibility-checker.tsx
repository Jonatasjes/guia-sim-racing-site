import { Cable, Check } from "lucide-react";
import { Suspense } from "react";

import { ButtonLink, Eyebrow, Heading, Skeleton } from "@/components/atoms";
import { ProductCard, ProductPhoto } from "@/components/molecules";
import { getBases, getCompatible } from "@/lib/home/queries";
import { formatCount } from "@/lib/format";
import { productsHref } from "@/lib/products/filters";
import { params } from "@/lib/routes";
import type { BaseOption } from "@/types/home";

import { BaseSelector } from "./base-selector";

const CARD_COUNT = 4;

/** "Funciona com o que eu tenho?": escolhe a base e mostra volantes e pedais compatíveis. */
export async function CompatibilityChecker({ searchParams }: Pick<PageProps<"/">, "searchParams">) {
  const [bases, query] = await Promise.all([getBases(), searchParams]);
  if (!bases?.length) return null;

  const selected = bases.find((base) => base.slug === query[params.base]) ?? null;

  return (
    <section
      id="compatibilidade"
      aria-labelledby="compatibilidade-titulo"
      className="relative isolate min-w-0 rounded-2xl border border-panel-line bg-panel p-8 text-white max-sm:p-5"
    >
      <div aria-hidden className="brand-stripes absolute inset-0 -z-10 rounded-2xl [--stripe:#ffffff12]" />
      <div className="flex items-center gap-10">
        <div className="min-w-0 flex-1">
          <Eyebrow className="text-[#d4d4d8]">
            <Cable aria-hidden className="size-4 text-[#ff6b77]" />
            Compatibilidade
          </Eyebrow>
          <Heading level={2} id="compatibilidade-titulo" className="mt-2">
            Funciona com o que eu tenho?
          </Heading>
          <p className="mb-4 mt-1.5 text-panel-muted">Escolha sua base ou kit para ver volantes e pedais que funcionam com ela.</p>
          <BaseSelector options={bases} selected={selected} />
        </div>
        {selected && (
          <ProductPhoto {...selected} sizes="224px" className="h-44 w-56 shrink-0 rounded-xl max-md:hidden" />
        )}
      </div>
      {selected && (
        // A chave muda com a base: o esqueleto aparece enquanto o novo resultado carrega.
        <Suspense key={selected.id} fallback={<ResultsSkeleton />}>
          <CompatibilityResults base={selected} />
        </Suspense>
      )}
    </section>
  );
}

async function CompatibilityResults({ base }: { base: BaseOption }) {
  const compatible = await getCompatible(base.id);

  if (!compatible || compatible.items.length === 0) {
    return (
      <p role="status" className="mt-6 border-t border-panel-line pt-6 text-panel-muted">
        {compatible
          ? "Ainda não temos volantes ou pedais compatíveis cadastrados para este produto."
          : "Não foi possível verificar agora. Tente de novo em alguns minutos."}
      </p>
    );
  }

  return (
    <div className="mt-6 border-t border-panel-line pt-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p role="status" className="flex items-center gap-2 font-semibold">
          <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[#166534]">
            <Check aria-hidden className="size-4" />
          </span>
          {formatCount(compatible.totalCount, "produto compatível", "produtos compatíveis")}
        </p>
        <ButtonLink href={productsHref({ compatibleWith: base.slug })} className="max-sm:w-full">
          Ver todos os compatíveis
        </ButtonLink>
      </div>
      <ul className="grid grid-cols-4 gap-3.5 max-lg:grid-cols-2 max-sm:gap-2.5">
        {compatible.items.map((product) => (
          <li key={product.id} className="grid">
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function ResultsSkeleton() {
  return (
    <div role="status" aria-label="Verificando a compatibilidade" className="mt-6 grid grid-cols-4 gap-3.5 border-t border-panel-line pt-6 max-lg:grid-cols-2">
      {Array.from({ length: CARD_COUNT }, (_, index) => (
        <Skeleton key={index} className="h-80 rounded-xl !bg-panel-raised" />
      ))}
    </div>
  );
}
