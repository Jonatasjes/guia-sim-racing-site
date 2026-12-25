"use client";

import { Search } from "lucide-react";
import { useRouter } from "next/navigation";

import { IconButton } from "@/components/atoms";
import { routes } from "@/lib/routes";

import { SEARCH_INPUT_ID } from "./search-form";

/** Leva para o campo de busca da página ou, se ela não tem um, para o da página inicial. */
export function SearchButton() {
  const router = useRouter();

  function goToSearch() {
    // O Next guarda escondida a página anterior, que pode ter o mesmo campo: vale o que está visível.
    const input = [...document.querySelectorAll<HTMLInputElement>(`#${SEARCH_INPUT_ID}`)].find((field) => field.checkVisibility());

    if (input) input.focus();
    else router.push(`${routes.home}#${SEARCH_INPUT_ID}`);
  }

  return (
    <IconButton label="Buscar" onClick={goToSearch}>
      <Search aria-hidden strokeWidth={1.75} />
    </IconButton>
  );
}
