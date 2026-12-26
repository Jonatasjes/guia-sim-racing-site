import { CATEGORY_LABELS, CATEGORY_ORDER } from "@/lib/labels";
import type { ApiCompatibleProduct, ApiComponentReference, ApiProduct, CompatibilityGroup, CompatibleItem, PartLink } from "@/types/product-detail";

import { toProductPhoto } from "./card";
import { CONNECTION_MODE_LABELS, FOR_PART_LABELS, PLATFORM_LABELS } from "./spec-labels";
import { labelList, partName } from "./specs";

const toLink = (part: ApiComponentReference): PartLink => ({ name: partName(part), slug: part.productSlug ?? null });

/**
 * Se vale mostrar o produto que traz a peça compatível. Um kit só interessa pela base dele (ex.: na página
 * de um câmbio, o G29) e nunca na página de outro kit com base: ninguém compra um kit só para usar o volante.
 */
const isUseful = (product: ApiCompatibleProduct, part: ApiComponentReference, pageIsKitWithBase: boolean) =>
  product.productType !== "Kit" || (!pageIsKitWithBase && part.componentType === "WheelBase");

/**
 * Produtos que funcionam com o da página, por categoria. A compatibilidade é cadastrada entre peças, mas o
 * visitante vê só produtos: peça que não vem em nenhum produto do site não aparece.
 */
export function toCompatibilityGroups(product: ApiProduct): CompatibilityGroup[] {
  const isKit = product.productType === "Kit";
  // Um kit sem base (ex.: câmbio com freio de mão) ainda precisa de uma.
  const isKitWithBase = isKit && (product.components ?? []).some((part) => part.componentType === "WheelBase");
  const items = new Map<string, CompatibleItem>();

  for (const part of product.components ?? []) {
    for (const compatibility of part.compatibilities ?? []) {
      // O "outro lado" é a ponta que não é esta peça.
      const other = compatibility.source?.id === part.id ? compatibility.target : compatibility.source;
      if (!other?.id) continue;

      const use = {
        details: [
          isKit && part.componentType && part.componentType !== "WheelBase" && `${FOR_PART_LABELS[part.componentType]} do kit`,
          compatibility.connectionMode && CONNECTION_MODE_LABELS[compatibility.connectionMode],
          labelList(compatibility.platforms, PLATFORM_LABELS),
        ]
          .filter(Boolean)
          .join(" · "),
        required: compatibility.required ? toLink(compatibility.required) : null,
      };

      for (const compatible of product.compatibleProducts ?? []) {
        if (!compatible.id || !compatible.slug || !compatible.componentIds?.includes(other.id)) continue;
        if (!isUseful(compatible, other, isKitWithBase)) continue;

        const item = items.get(compatible.id) ?? { ...toProductPhoto(compatible), id: compatible.id, slug: compatible.slug, uses: [] };
        items.set(compatible.id, item);

        // Câmbio e freio de mão na mesma unidade têm a mesma compatibilidade duas vezes.
        if (!item.uses.some((current) => JSON.stringify(current) === JSON.stringify(use))) item.uses.push(use);
      }
    }
  }

  return CATEGORY_ORDER.flatMap((type) => {
    const group = [...items.values()].filter((item) => item.productType === type).sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
    return group.length > 0 ? [{ label: CATEGORY_LABELS[type], items: group }] : [];
  });
}
