import { formatDecimal, formatList } from "@/lib/format";
import { toImageUrl } from "@/lib/images";
import { PLATFORM_FAMILY, PLATFORM_FAMILY_LABELS } from "@/lib/labels";
import type { ProductPhotoData } from "@/types/home";
import type { ApiBestPrice, ApiProductCard, ApiProductSummary, Platform, Price, ProductCardData } from "@/types/product";

const toFamilies = (platforms: Platform[]) => [...new Set(platforms.map((platform) => PLATFORM_FAMILY_LABELS[PLATFORM_FAMILY[platform]]))];

function specsOf(item: ApiProductCard): string[] {
  const specs: string[] = [];

  if (item.peakTorqueNm != null) specs.push(`${formatDecimal(item.peakTorqueNm)} Nm`);
  if (item.loadCellCapacityKg != null) specs.push(`Célula de carga de ${formatDecimal(item.loadCellCapacityKg)} kg`);
  if (item.platforms?.length) specs.push(formatList(toFamilies(item.platforms)));

  return specs;
}

/** Quantidade e valor da parcela. Null se a loja não parcela ou não foi informado. */
export function toInstallments({ installmentPrice: total, installmentCount: count }: Pick<ApiBestPrice, "installmentPrice" | "installmentCount">) {
  return total && count && count > 1 ? { count, value: total / count } : null;
}

const toPrice = (price: ApiProductCard["bestPrice"]): Price | null =>
  price?.cashPrice
    ? {
        cash: price.cashPrice,
        installments: toInstallments(price),
        sellerName: price.sellerName ?? "",
        isInternational: price.isInternational ?? false,
        note: price.note ?? null,
        seenAt: price.collectedAt ?? "",
      }
    : null;

/** Só o necessário para mostrar a foto do produto. */
export const toProductPhoto = (item: ApiProductSummary): ProductPhotoData => ({
  name: item.name ?? "",
  imageUrl: item.imageUrl ? toImageUrl(item.imageUrl) : null,
  productType: item.productType ?? "Kit",
});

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
