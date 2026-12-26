"use client";

import { Check, ChevronDown, Search } from "lucide-react";
import { useId, useRef, useState, type KeyboardEvent } from "react";

import { CATEGORY_LABELS, CATEGORY_SINGULAR } from "@/lib/labels";
import type { EquipmentOption } from "@/types/home";

import { ProductPhoto } from "./product-photo";

type EquipmentComboboxProps = {
  options: EquipmentOption[];
  /** Texto do campo enquanto nada foi escolhido. */
  placeholder: string;
  selected: EquipmentOption | null;
  onSelect: (option: EquipmentOption) => void;
};

const normalize = (text: string) =>
  text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();

/** Texto onde a busca procura. A categoria entra para "pedal" achar "Pedais MOZA". */
const searchable = ({ name, productType }: EquipmentOption) =>
  normalize(`${name} ${CATEGORY_SINGULAR[productType]} ${CATEGORY_LABELS[productType]}`);

/** Campo com busca para escolher o equipamento. Funciona pelo teclado: setas, Enter e Esc. */
export function EquipmentCombobox({ options, placeholder, selected, onSelect }: EquipmentComboboxProps) {
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  // Null enquanto a pessoa não digita: o campo mostra o escolhido.
  const [query, setQuery] = useState<string | null>(null);
  const [active, setActive] = useState(0);

  const words = normalize(query ?? "").split(/\s+/);
  const matches = open ? options.filter((option) => words.every((word) => searchable(option).includes(word))) : [];

  function show() {
    setOpen(true);
    setActive(0);
  }

  function close() {
    setOpen(false);
    setQuery(null);
  }

  function choose(option: EquipmentOption) {
    close();
    onSelect(option);
  }

  function moveTo(index: number) {
    setActive(index);
    document.getElementById(`${id}-${index}`)?.scrollIntoView({ block: "nearest" });
  }

  function handleKey(event: KeyboardEvent) {
    if (event.key === "Escape") close();
    else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!open) return show();
      if (matches.length > 0) moveTo((active + (event.key === "ArrowDown" ? 1 : -1) + matches.length) % matches.length);
    } else if (event.key === "Enter" && open && matches[active]) {
      event.preventDefault();
      choose(matches[active]);
    }
  }

  return (
    <div className="relative w-full max-w-md" onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && close()}>
      <div className="flex min-h-12 items-center gap-2.5 rounded-lg border border-panel-line bg-panel-raised px-3 focus-within:border-white">
        <Search aria-hidden className="size-5 shrink-0 text-panel-muted" strokeWidth={1.75} />
        <input
          ref={inputRef}
          role="combobox"
          aria-label="Seu equipamento"
          aria-expanded={open}
          aria-controls={`${id}-lista`}
          aria-autocomplete="list"
          aria-activedescendant={open && matches[active] ? `${id}-${active}` : undefined}
          autoComplete="off"
          placeholder={open ? "Digite para buscar" : placeholder}
          value={query ?? (open ? "" : (selected?.name ?? ""))}
          onClick={show}
          onChange={(event) => {
            setQuery(event.target.value);
            show();
          }}
          onKeyDown={handleKey}
          className="min-h-11 w-full min-w-0 text-ellipsis bg-transparent text-base text-white outline-none placeholder:text-panel-muted"
        />
        <button
          type="button"
          tabIndex={-1}
          aria-label="Mostrar opções"
          // Sem isto, o clique tiraria o foco do campo antes de abrir a lista.
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => {
            if (open) return close();
            inputRef.current?.focus();
            show();
          }}
          className="grid size-9 shrink-0 place-items-center"
        >
          <ChevronDown aria-hidden className={`size-5 text-panel-muted transition-transform ${open ? "rotate-180" : ""}`} strokeWidth={1.75} />
        </button>
      </div>
      <ul
        id={`${id}-lista`}
        role="listbox"
        aria-label="Equipamentos"
        hidden={!open}
        className="absolute inset-x-0 top-full z-10 mt-1.5 max-h-80 overflow-y-auto rounded-lg border border-line bg-surface p-1.5 text-foreground shadow-xl"
      >
        {matches.map((option, index) => (
          <li
            key={option.id}
            id={`${id}-${index}`}
            role="option"
            aria-selected={option.id === selected?.id}
            onMouseDown={(event) => event.preventDefault()}
            onMouseEnter={() => setActive(index)}
            onClick={() => choose(option)}
            className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-md px-2 py-1 text-sm ${index === active ? "bg-sub" : ""}`}
          >
            <ProductPhoto {...option} decorative sizes="48px" className="size-10 shrink-0 rounded-md [&_div]:text-[0px] [&_svg]:size-5" />
            <span className="flex-1">
              {option.name}
              <span className="block text-xs text-muted">{CATEGORY_SINGULAR[option.productType]}</span>
            </span>
            {option.id === selected?.id && <Check aria-hidden className="size-4 shrink-0 text-brand-text" />}
          </li>
        ))}
        {open && matches.length === 0 && <li className="px-2 py-3 text-sm text-muted">Nenhum equipamento encontrado.</li>}
      </ul>
    </div>
  );
}
