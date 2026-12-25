import type { ReactNode } from "react";

/** Texto pequeno em maiúsculas acima de um título. */
export function Eyebrow({ className = "", children }: { className?: string; children: ReactNode }) {
  return <p className={`flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] ${className}`}>{children}</p>;
}
