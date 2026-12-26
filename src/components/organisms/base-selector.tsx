"use client";

import { useRouter } from "next/navigation";

import { BaseCombobox } from "@/components/molecules";
import { params } from "@/lib/routes";
import type { BaseOption } from "@/types/home";

type BaseSelectorProps = {
  options: BaseOption[];
  selected: BaseOption | null;
  /** Página onde o seletor está. */
  path: string;
};

/** Guarda a base escolhida na URL: o servidor monta o resultado e o endereço pode ser compartilhado. */
export function BaseSelector({ options, selected, path }: BaseSelectorProps) {
  const router = useRouter();

  return (
    <BaseCombobox
      options={options}
      selected={selected}
      onSelect={(option) => router.replace(`${path}?${new URLSearchParams({ [params.base]: option.slug })}`, { scroll: false })}
    />
  );
}
