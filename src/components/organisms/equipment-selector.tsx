"use client";

import { useRouter } from "next/navigation";

import { EquipmentCombobox } from "@/components/molecules";
import { params } from "@/lib/routes";
import type { EquipmentOption } from "@/types/home";

type EquipmentSelectorProps = {
  options: EquipmentOption[];
  placeholder: string;
  selected: EquipmentOption | null;
  /** Página onde o seletor está. */
  path: string;
};

/** Guarda o equipamento escolhido na URL: o servidor monta o resultado e o endereço pode ser compartilhado. */
export function EquipmentSelector({ options, placeholder, selected, path }: EquipmentSelectorProps) {
  const router = useRouter();

  return (
    <EquipmentCombobox
      options={options}
      placeholder={placeholder}
      selected={selected}
      onSelect={(option) => router.replace(`${path}?${new URLSearchParams({ [params.equipment]: option.slug })}`, { scroll: false })}
    />
  );
}
