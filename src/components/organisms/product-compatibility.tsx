import { ArrowLink, Heading } from "@/components/atoms";
import { CompatibleItem, Section } from "@/components/molecules";
import { productsHref } from "@/lib/products/filters";
import type { CompatibilityGroup, CompatibleItem as CompatibleItemData } from "@/types/product-detail";

/** Quantos aparecem antes do "Ver mais". */
const VISIBLE = 6;

/** Melhor preço pelo id do produto. Null se a API não respondeu. */
type Prices = Record<string, number> | null;

type ProductCompatibilityProps = {
  id: string;
  title?: string;
  slug: string;
  groups: CompatibilityGroup[];
  prices: Prices;
  /** Mostra tudo, sem o "Ver mais". */
  showAll?: boolean;
};

/** O que funciona com o produto, por tipo de peça. */
export function ProductCompatibility({ id, title = "Funciona com", slug, groups, prices, showAll = false }: ProductCompatibilityProps) {
  if (groups.length === 0) return null;

  const visible = showAll ? Infinity : VISIBLE;

  return (
    <Section id={id} title={title} action={<ArrowLink href={productsHref({ compatibleWith: slug })}>Ver na lista</ArrowLink>}>
      <div className="grid gap-7">
        {groups.map(({ label, items }) => (
          <div key={label}>
            <Heading level={3} className="mb-3">
              {label} <span className="font-medium text-muted">({items.length})</span>
            </Heading>
            <ItemGrid items={items.slice(0, visible)} prices={prices} />
            {items.length > visible && (
              <details className="group mt-3">
                <summary className="flex min-h-11 w-fit cursor-pointer items-center text-sm font-semibold text-brand-text hover:underline group-open:hidden">
                  Ver mais {items.length - visible}
                </summary>
                <ItemGrid items={items.slice(visible)} prices={prices} />
              </details>
            )}
          </div>
        ))}
      </div>
    </Section>
  );
}

function ItemGrid({ items, prices }: { items: CompatibleItemData[]; prices: Prices }) {
  return (
    <ul className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
      {items.map((item) => (
        <li key={item.id}>
          <CompatibleItem item={item} price={prices?.[item.id] ?? null} hasPrices={prices !== null} />
        </li>
      ))}
    </ul>
  );
}
