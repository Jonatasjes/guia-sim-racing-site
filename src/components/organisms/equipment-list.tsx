import Link from "next/link";

import { CategoryIcon } from "@/components/atoms";
import { EquipmentCard, Section } from "@/components/molecules";
import { CATEGORY_LABELS, CATEGORY_ORDER, CATEGORY_SLUGS } from "@/lib/labels";
import { params, routes } from "@/lib/routes";
import type { EquipmentOption } from "@/types/home";

type EquipmentListProps = {
  equipment: EquipmentOption[];
  /** Categoria aberta, como aparece na URL. Sem ela, ou se não existir, abre a primeira. */
  category?: string | string[];
};

/** Equipamentos para escolher pela foto, uma categoria por vez. */
export function EquipmentList({ equipment, category }: EquipmentListProps) {
  const types = CATEGORY_ORDER.filter((type) => equipment.some((item) => item.productType === type));
  const current = types.find((type) => CATEGORY_SLUGS[type] === category) ?? types[0];
  const items = equipment.filter((item) => item.productType === current);

  return (
    <Section id="equipamentos" title="Ou escolha pela foto">
      <nav aria-label="Categorias" className="scroll-row mb-4 max-sm:-mx-4 max-sm:px-4">
        <ul className="flex gap-2">
          {types.map((type) => (
            <li key={type} className="shrink-0 snap-start">
              <Link
                href={`${routes.compatibility}?${new URLSearchParams({ [params.type]: CATEGORY_SLUGS[type] })}`}
                replace
                scroll={false}
                aria-current={type === current ? "true" : undefined}
                className="flex min-h-11 items-center gap-2 rounded-lg border border-line bg-surface px-3.5 text-sm font-semibold transition-colors hover:border-brand aria-[current=true]:border-brand aria-[current=true]:text-brand-text"
              >
                <CategoryIcon type={type} className="size-5" />
                {CATEGORY_LABELS[type]}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <ul className="grid grid-cols-2 gap-3.5 max-sm:gap-2.5 md:grid-cols-3 lg:grid-cols-5">
        {items.map((item) => (
          <li key={item.id}>
            <EquipmentCard equipment={item} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
