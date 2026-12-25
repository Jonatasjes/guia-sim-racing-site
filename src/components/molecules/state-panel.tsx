import type { ReactNode } from "react";

import { Heading } from "@/components/atoms";

type StatePanelProps = {
  icon: ReactNode;
  title: string;
  description: string;
  actions?: ReactNode;
};

/** Aviso centralizado para quando não há o que mostrar (erro, página não encontrada). */
export function StatePanel({ icon, title, description, actions }: StatePanelProps) {
  return (
    <div className="rounded-xl border border-line bg-surface px-6 py-12 text-center [&>svg]:mx-auto [&>svg]:mb-3 [&>svg]:size-7 [&>svg]:text-muted">
      {icon}
      <Heading level={2}>{title}</Heading>
      <p className="mt-2 text-muted">{description}</p>
      {actions && <div className="mt-6 flex justify-center">{actions}</div>}
    </div>
  );
}
