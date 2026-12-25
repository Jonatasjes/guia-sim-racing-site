import type { ReactNode } from "react";

/** Etiqueta curta (ex.: "Fora de linha"). */
export function Tag({ className = "", children }: { className?: string; children: ReactNode }) {
  return <span className={`rounded-md bg-panel px-2 py-1 text-xs font-semibold text-white ${className}`}>{children}</span>;
}
