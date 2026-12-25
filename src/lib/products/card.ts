import { formatDecimal, formatList } from "@/lib/format";
import { toImageUrl } from "@/lib/images";
import { PLATFORM_FAMILY, PLATFORM_FAMILY_LABELS } from "@/lib/labels";
import type { ApiProductCard, Platform, Price, ProductCardData } from "@/types/product";

const toFamilies = (platforms: Platform[]) => [...new Set(platforms.map((platform) => PLATFORM_FAMILY_LABELS[PLATFORM_FAMILY[platform]]))];

function specsOf(item: ApiProductCard): string[] {
  const specs: string[] = [];

  if (item.peakTorqueNm != null) specs.push(`${formatDecimal(item.peakTorqueNm)} Nm`);
  if (item.loadCellCapacityKg != null) specs.push(`Célula de carga de ${formatDecimal(item.loadCellCapacityKg)} kg`);
  if (item.platforms?.length) specs.push(formatList(toFamilies(item.platforms)));

  return specs;
}

function toPrice(price: ApiProductCard["bestPrice"]): Price | null {
  if (!price?.cashPrice) return null;

  const { installmentPrice: total, installmentCount: count } = price;

  return {
    cash: price.cashPrice,
    installments: total && count && count > 1 ? { count, value: total / count } : null,
    sellerName: price.sellerName ?? "",
    seenAt: price.collectedAt ?? "",
  };
}

/** Produto da API no formato dos cards. */
export const toProductCard = (item: ApiProductCard): ProductCardData => ({
  id: item.id ?? "",
  slug: item.slug ?? "",
  name: item.name ?? "",
  brand: item.brand ?? "",
  productType: item.productType ?? "Kit",
  specs: specsOf(item),
  imageUrl: item.imageUrl ? toImageUrl(item.imageUrl) : null,
  price: toPrice(item.bestPrice),
  isDiscontinued: item.status === "Discontinued",
});
