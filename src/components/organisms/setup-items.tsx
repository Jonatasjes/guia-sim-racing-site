import { Section, SetupItemRow } from "@/components/molecules";
import { formatCount, formatList, formatPrice } from "@/lib/format";
import type { SetupCardData } from "@/types/setup";

/** O que comprar, com o total ao lado. No celular, o total vem primeiro. */
export function SetupItems({ setup }: { setup: SetupCardData }) {
  const { items, options, total } = setup;
  const stores = new Set(items.flatMap((item) => item.price?.sellerName ?? [])).size;
  const unpriced = items.filter((item) => !item.price).map((item) => item.name);

  return (
    <div className="grid items-start gap-x-6 gap-y-6 lg:grid-cols-[minmax(0,1fr)_320px]">
      <aside className="rounded-xl border border-line bg-surface p-5 lg:sticky lg:top-24 lg:order-last">
        {total === null ? (
          <>
            <p className="text-lg font-bold">Total indisponível no momento</p>
            <p className="mt-1 text-sm text-muted">Sem preço atual: {formatList(unpriced)}.</p>
          </>
        ) : (
          <>
            <p className="text-sm font-semibold text-muted">Total do setup</p>
            <p className="mt-0.5 text-4xl font-extrabold tracking-[-0.04em]">{formatPrice(total)}</p>
            <p className="mt-1 text-sm text-muted">
              à vista, sem frete, somando o melhor preço de cada produto em {formatCount(stores, "loja", "lojas")}.
            </p>
          </>
        )}
        <p className="mt-3 border-t border-line pt-3 text-xs text-muted">
          Confira o valor na loja antes de comprar: os preços podem mudar.
          {[...items, ...options].some((item) => item.isAffiliate) && " Links de afiliado: podemos receber comissão, sem custo extra para você."}
        </p>
      </aside>
      <div className="grid min-w-0 gap-8">
        <Section id="produtos" title="O que comprar">
          <ul className="divide-y divide-line overflow-hidden rounded-xl border border-line bg-surface">
            {items.map((item) => (
              <li key={item.id}>
                <SetupItemRow item={item} />
              </li>
            ))}
          </ul>
        </Section>
        {options.length > 0 && (
          <Section id="opcionais" title="Opcionais">
            <p className="-mt-2 mb-3.5 text-muted max-sm:mt-0">Outras opções e extras. Não entram no total.</p>
            <ul className="divide-y divide-line overflow-hidden rounded-xl border border-line bg-surface">
              {options.map((option) => (
                <li key={option.id}>
                  <SetupItemRow item={option} note={option.note} />
                </li>
              ))}
            </ul>
          </Section>
        )}
      </div>
    </div>
  );
}
