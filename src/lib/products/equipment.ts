import "server-only";

import { cacheLife } from "next/cache";

import { api } from "@/lib/api/client";
import { orNull } from "@/lib/api/or-null";
import { CATEGORY_ORDER } from "@/lib/labels";
import type { EquipmentOption } from "@/types/home";
import type { ApiProductFilter } from "@/types/product";

import { toProductPhoto } from "./card";

const PAGE_SIZE = 100;
// Teto de segurança para não percorrer a listagem sem fim.
const MAX_PAGES = 10;

async function loadEquipment(filter: ApiProductFilter): Promise<EquipmentOption[]> {
  "use cache";
  cacheLife("minutes");

  const options: EquipmentOption[] = [];

  for (let page = 1; page <= MAX_PAGES; page++) {
    const { data, response } = await api.POST("/api/v1/products/filter", {
      params: { query: { page, pageSize: PAGE_SIZE } },
      body: filter,
    });
    if (!data) throw new Error(`A API respondeu ${response.status}`);

    options.push(...(data.items ?? []).map((item) => ({ ...toProductPhoto(item), id: item.id ?? "", slug: item.slug ?? "" })));
    if (page * PAGE_SIZE >= (data.totalCount ?? 0)) break;
  }

  // A API já devolve em ordem alfabética; aqui só separa por categoria.
  return options.sort((a, b) => CATEGORY_ORDER.indexOf(a.productType) - CATEGORY_ORDER.indexOf(b.productType));
}

/** Todos os produtos, por categoria e nome. Null se a API não responder. */
export const getEquipment = () => orNull("getEquipment", () => loadEquipment({}));

/** Só os que têm base: as avulsas e os kits (o filtro de torque só traz esses). Null se a API não responder. */
export const getBases = () => orNull("getBases", () => loadEquipment({ minPeakTorqueNm: 0 }));
