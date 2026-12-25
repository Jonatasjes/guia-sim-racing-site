import { ArrowLink, Heading } from "@/components/atoms";
import { CompatibleItem, Section } from "@/components/molecules";
import { productsHref } from "@/lib/products/filters";
import type { CompatibilityGroup, CompatibleItem as CompatibleItemData } from "@/types/product-detail";

/** Quantos aparecem antes do "Ver mais". */
const VISIBLE = 6;

type ProductCompatibilityProps = { id: string; slug: string; groups: CompatibilityGroup[] };

/** O que funciona com o produto, por tipo de peça. */
export function ProductCompatibility({ id, slug, groups }: ProductCompatibilityProps) {
  if (groups.length === 0) return null;

  return (
    <Section id={id} title="Funciona com" action={<ArrowLink href={productsHref({ compatibleWith: slug })}>Ver na lista</ArrowLink>}>
      <div className="grid gap-7">
        {groups.map(({ label, items }) => (
          <div key={label}>
            <Heading level={3} className="mb-3">
              {label} <span className="font-medium text-muted">({items.length})</span>
            </Heading>
            <ItemGrid items={items.slice(0, VISIBLE)} />
            {items.length > VISIBLE && (
              <details className="group mt-3">
                <summary className="flex min-h-11 w-fit cursor-pointer items-center text-sm font-semibold text-brand-text hover:underline group-open:hidden">
                  Ver mais {items.length - VISIBLE}
                </summary>
                <ItemGrid items={items.slice(VISIBLE)} />
              </details>
            )}
          </div>
        ))}
      </div>
    </Section>
  );
}

function ItemGrid({ items }: { items: CompatibleItemData[] }) {
  return (
    <ul className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
      {items.map((item) => (
        <li key={item.id}>
          <CompatibleItem item={item} />
        </li>
      ))}
    </ul>
  );
}
