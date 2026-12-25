import { Search } from "lucide-react";
import Form from "next/form";

import { Button } from "@/components/atoms";
import { params, routes } from "@/lib/routes";

export const SEARCH_INPUT_ID = "busca";

/** Busca de produtos. É um formulário comum, então funciona antes de o JavaScript carregar. */
export function SearchForm({ className = "" }: { className?: string }) {
  return (
    <Form
      action={routes.products}
      role="search"
      className={`flex min-h-14 items-center gap-3 rounded-xl border border-strong bg-surface p-1.5 pl-4 focus-within:border-brand max-sm:gap-2 max-sm:pl-3 ${className}`}
    >
      <Search aria-hidden className="size-5 shrink-0 text-muted" strokeWidth={1.75} />
      <input
        id={SEARCH_INPUT_ID}
        name={params.search}
        type="search"
        aria-label="Buscar equipamentos"
        placeholder="Marca, modelo ou tipo"
        maxLength={100}
        required
        className="min-h-11 w-full min-w-0 bg-transparent text-base outline-none placeholder:text-muted"
      />
      <Button type="submit" className="max-sm:px-3.5">
        Buscar
      </Button>
    </Form>
  );
}
