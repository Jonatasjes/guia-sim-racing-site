import type { ReactNode } from "react";

import { Heading } from "@/components/atoms";

type SectionProps = {
  /** Âncora da seção; também liga o título à região para leitores de tela. */
  id: string;
  title: string;
  /** Link à direita do título. */
  action?: ReactNode;
  children: ReactNode;
};

/** Seção da página: título, ação opcional e conteúdo. */
export function Section({ id, title, action, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="min-w-0">
      <div className="mb-4 flex min-h-11 items-center justify-between gap-4 max-sm:mb-2">
        <Heading level={2} id={`${id}-titulo`}>
          {title}
        </Heading>
        {action}
      </div>
      {children}
    </section>
  );
}
