import { Search } from "lucide-react";
import Form from "next/form";

import { Button } from "@/components/atoms";
import { SEARCH_MAX_LENGTH } from "@/lib/products/filters";
import { params, routes } from "@/lib/routes";

export const SEARCH_INPUT_ID = "busca";

type SearchFormProps = {
  className?: string;
  /** Busca atual, para o campo já vir preenchido. */
  defaultValue?: string;
  /** Filtros que continuam valendo na nova busca. */
  keep?: [string, string][];
};

/** Busca de produtos. É um formulário comum, então funciona antes de o JavaScript carregar. */
export function SearchForm({ className = "", defaultValue = "", keep = [] }: SearchFormProps) {
  return (
    <Form
      action={routes.products}
      role="search"
      className={`flex min-h-14 items-center gap-3 rounded-xl border border-strong bg-surface p-1.5 pl-4 focus-within:border-brand max-sm:gap-2 max-sm:pl-3 ${className}`}
    >
      {keep.map(([name, value]) => (
        <input key={`${name}-${value}`} type="hidden" name={name} value={value} />
      ))}
      <Search aria-hidden className="size-5 shrink-0 text-muted" strokeWidth={1.75} />
      <input
        id={SEARCH_INPUT_ID}
        name={params.search}
        type="search"
        aria-label="Buscar equipamentos"
        placeholder="Marca, modelo ou tipo"
        // A chave recria o campo quando a busca muda por um link, sem ser digitada nele.
        key={defaultValue}
        defaultValue={defaultValue}
        maxLength={SEARCH_MAX_LENGTH}
        className="min-h-11 w-full min-w-0 bg-transparent text-base outline-none placeholder:text-muted"
      />
      <Button type="submit" className="max-sm:px-3.5">
        Buscar
      </Button>
    </Form>
  );
}
