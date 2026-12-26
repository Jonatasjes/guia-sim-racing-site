import "server-only";

import { LEVELS } from "@/lib/labels";
import { toProductPhoto } from "@/lib/products/card";
import { CONNECTION_TYPE_LABELS, PART_LABELS, PLATFORM_LABELS } from "@/lib/products/spec-labels";
import { labelList, measure, partName, partSpecRows } from "@/lib/products/specs";
import { toReviewHtml } from "@/lib/rich-text";
import { youtubeVideoId } from "@/lib/url";
import type { ApiComparedProduct, ApiComparisonPage, ComparisonDetail, ComparisonGroup, ComparisonRow } from "@/types/comparison";
import type { ApiProductComponent } from "@/types/product-detail";

type PartType = keyof typeof PART_LABELS;

const PART_TYPES = Object.keys(PART_LABELS) as PartType[];

const toRow = (label: string, values: (string | null | undefined)[]): ComparisonRow => ({
  label,
  values: values.map((value) => value || null),
  isDifferent: new Set(values.map((value) => value || null)).size > 1,
});

const hasValue = (row: ComparisonRow) => row.values.some(Boolean);

/** Valor de uma linha quando o produto tem mais de uma peça do mesmo tipo (ex.: hub e aro). */
function joinValues(values: (string | null | undefined)[]): string | null {
  const known = [...new Set(values.filter((value): value is string => Boolean(value)))];
  // "Sim" em qualquer uma vale para o conjunto.
  return known.includes("Sim") ? "Sim" : known.join(" + ") || null;
}

const productRows = (products: ApiComparedProduct[]): ComparisonRow[] =>
  [
    toRow("Funciona em", products.map((product) => labelList(product.platforms, PLATFORM_LABELS))),
    toRow(
      "Indicado para",
      products.map(({ targetLevel, levelNotes }) => targetLevel && [LEVELS[targetLevel].label, levelNotes].filter(Boolean).join(". ")),
    ),
    toRow("Conexão", products.map((product) => labelList(product.connections, CONNECTION_TYPE_LABELS))),
    toRow("Peso", products.map((product) => measure(product.weightKg, "kg"))),
  ].filter(hasValue);

function partRows(partsByProduct: ApiProductComponent[][]): ComparisonRow[] {
  const specs = partsByProduct.map((parts) => parts.map(partSpecRows));
  const labels = specs.flat()[0]?.map(([label]) => label) ?? [];

  return labels.map((label, index) => toRow(label, specs.map((parts) => joinValues(parts.map((rows) => rows[index][1]))))).filter(hasValue);
}

/** Características lado a lado: as do produto e as de cada tipo de peça. */
function toGroups(products: ApiComparedProduct[]): ComparisonGroup[] {
  const general = productRows(products);
  const partGroups = PART_TYPES.flatMap((type) => {
    const parts = products.map((product) => (product.components ?? []).filter((part) => part.componentType === type));
    return parts.some((list) => list.length > 0) ? [{ type, parts }] : [];
  });

  // Produtos de uma peça só: a ficha dela é a do produto, sem repetir o que já está nas linhas gerais.
  if (partGroups.length === 1) {
    const shown = new Set(general.map((row) => row.label));
    return [{ title: null, rows: [...general, ...partRows(partGroups[0].parts).filter((row) => !shown.has(row.label))] }];
  }

  return [
    { title: null, rows: general },
    ...partGroups.map(({ type, parts }) => ({
      title: PART_LABELS[type],
      rows: [toRow("Modelo", parts.map((list) => list.map(partName).join(" + ") || "Não vem no kit")), ...partRows(parts)],
    })),
  ].filter((group) => group.rows.length > 0);
}

/** Comparação da API no formato da página. */
export function toComparisonDetail(data: ApiComparisonPage): ComparisonDetail {
  const products = data.products ?? [];

  return {
    slug: data.slug ?? "",
    title: data.title ?? "",
    summary: data.summary ?? null,
    updatedAt: data.updatedAt ?? "",
    html: toReviewHtml(data.content),
    videoId: youtubeVideoId(data.youtubeUrl),
    products: products.map((product) => ({
      ...toProductPhoto(product),
      id: product.id ?? "",
      slug: product.slug ?? "",
      brand: product.brand ?? "",
      isDiscontinued: product.status === "Discontinued",
    })),
    groups: toGroups(products),
  };
}
