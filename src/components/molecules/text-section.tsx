import type { ReactNode } from "react";

import { Heading } from "@/components/atoms";

type TextSectionProps = {
  title: string;
  /** Parágrafos e listas, com o mesmo estilo do texto dos reviews. */
  children: ReactNode;
};

/** Trecho de uma página de texto: título e parágrafos. */
export function TextSection({ title, children }: TextSectionProps) {
  return (
    <section className="max-w-3xl">
      <Heading level={2} className="mb-3 !text-2xl max-sm:!text-xl">
        {title}
      </Heading>
      <div className="rich-text">{children}</div>
    </section>
  );
}
