import "server-only";

import { toImageUrl } from "@/lib/images";
import { LEVELS } from "@/lib/labels";
import { toReviewHtml } from "@/lib/rich-text";
import { isHttpUrl, youtubeVideoId } from "@/lib/url";
import type { ApiProduct, ApiProductComponent, ProductDetail, ProductPart } from "@/types/product-detail";

import { toCompatibilityGroups } from "./compatibility";
import { CONNECTION_TYPE_LABELS, PART_LABELS, PLATFORM_LABELS } from "./spec-labels";
import { labelList, measure, partName, partSpecs, toSpecs } from "./specs";

const toPart = (part: ApiProductComponent, productSlug: string): ProductPart => ({
  id: part.id ?? "",
  slug: part.productSlug && part.productSlug !== productSlug ? part.productSlug : null,
  name: partName(part),
  productType: part.componentType ?? "Accessory",
  typeLabel: part.componentType ? PART_LABELS[part.componentType] : "",
  quantity: part.quantity ?? 1,
  imageUrl: part.mainImageUrl ? toImageUrl(part.mainImageUrl) : null,
  specs: partSpecs(part),
  notes: part.notes ?? null,
});

/** Produto da API no formato da página. */
export function toProductDetail(product: ApiProduct): ProductDetail {
  const slug = product.slug ?? "";
  const parts = product.components ?? [];
  const level = product.targetLevel ?? null;

  return {
    id: product.id ?? "",
    slug,
    name: product.name ?? "",
    brand: product.brand ?? "",
    productType: product.productType ?? "Kit",
    isDiscontinued: product.status === "Discontinued",
    level,
    overview: product.notes ?? null,
    facts: toSpecs([
      ["Funciona em", labelList(product.platforms, PLATFORM_LABELS)],
      ["Indicado para", level && [LEVELS[level].label, product.levelNotes].filter(Boolean).join(". ")],
      ["Conexão", labelList(product.connections, CONNECTION_TYPE_LABELS)],
      ["Peso", measure(product.weightKg, "kg")],
    ]),
    imageUrls: (product.imageUrls ?? []).map(toImageUrl),
    parts: parts.map((part) => toPart(part, slug)),
    compatibility: toCompatibilityGroups(product),
    review: { html: toReviewHtml(product.reviewContent), videoId: youtubeVideoId(product.youtubeUrl) },
    referenceUrl: isHttpUrl(product.url) ? product.url : null,
  };
}
