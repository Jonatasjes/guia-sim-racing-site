import { Cable } from "lucide-react";
import type { ReactNode } from "react";

import { Eyebrow, Heading } from "@/components/atoms";
import { ProductPhoto } from "@/components/molecules";
import type { BaseOption } from "@/types/home";

import { BaseSelector } from "./base-selector";

type CompatibilityPanelProps = {
  id: string;
  /** Rótulo acima do título, para quando a página não é só sobre isso. */
  eyebrow?: string;
  title: string;
  description: string;
  bases: BaseOption[];
  selected: BaseOption | null;
  /** Página onde o painel está: a base escolhida vai para a URL dela. */
  path: string;
  /** Resultado, dentro do painel. */
  children?: ReactNode;
};

/** Painel para escolher a base ou o kit, com a foto do escolhido. */
export function CompatibilityPanel({ id, eyebrow, title, description, bases, selected, path, children }: CompatibilityPanelProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      // z-10: a lista de opções passa por cima do que vem depois do painel.
      className="relative isolate z-10 min-w-0 rounded-2xl border border-panel-line bg-panel p-8 text-white max-sm:p-5"
    >
      <div aria-hidden className="brand-stripes absolute inset-0 -z-10 rounded-2xl [--stripe:#ffffff12]" />
      <div className="flex items-center gap-10">
        <div className="min-w-0 flex-1">
          {eyebrow && (
            <Eyebrow className="mb-2 text-[#d4d4d8]">
              <Cable aria-hidden className="size-4 text-[#ff6b77]" />
              {eyebrow}
            </Eyebrow>
          )}
          <Heading level={2} id={`${id}-titulo`}>
            {title}
          </Heading>
          <p className="mb-4 mt-1.5 text-panel-muted">{description}</p>
          <BaseSelector options={bases} selected={selected} path={path} />
        </div>
        {selected && <ProductPhoto {...selected} sizes="224px" className="h-44 w-56 shrink-0 rounded-xl max-md:hidden" />}
      </div>
      {children}
    </section>
  );
}
