import { Check } from "lucide-react";
import { Suspense } from "react";

import { ButtonLink, Skeleton } from "@/components/atoms";
import { ProductCard } from "@/components/molecules";
import { formatCount } from "@/lib/format";
import { getCompatible } from "@/lib/home/queries";
import { getBases } from "@/lib/products/equipment";
import { compatibilityHref, params, routes } from "@/lib/routes";
import type { EquipmentOption } from "@/types/home";

import { CompatibilityPanel } from "./compatibility-panel";

const CARD_COUNT = 4;

/** "Funciona com o que eu tenho?": escolhe a base e mostra volantes e pedais compatíveis. */
export async function CompatibilityChecker({ searchParams }: Pick<PageProps<"/">, "searchParams">) {
  const [bases, query] = await Promise.all([getBases(), searchParams]);
  if (!bases?.length) return null;

  const selected = bases.find((base) => base.slug === query[params.equipment]) ?? null;

  return (
    <CompatibilityPanel
      id="compatibilidade"
      eyebrow="Compatibilidade"
      title="Funciona com o que eu tenho?"
      description="Escolha sua base ou kit para ver volantes e pedais que funcionam com ela."
      options={bases}
      placeholder="Selecione sua base ou kit"
      selected={selected}
      path={routes.home}
    >
      {selected && (
        // A chave muda com a base: o esqueleto aparece enquanto o novo resultado carrega.
        <Suspense key={selected.id} fallback={<ResultsSkeleton />}>
          <CompatibilityResults base={selected} />
        </Suspense>
      )}
    </CompatibilityPanel>
  );
}

async function CompatibilityResults({ base }: { base: EquipmentOption }) {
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
        <ButtonLink href={compatibilityHref(base.slug)} className="max-sm:w-full">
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
