import type { ReactNode } from "react";

export type TagTone = "dark" | "success" | "neutral";

const TONES: Record<TagTone, string> = {
  dark: "bg-panel text-white",
  success: "bg-[#166534] text-white",
  neutral: "border border-line bg-sub text-foreground",
};

/** Etiqueta curta (ex.: "Fora de linha"). */
export function Tag({ tone = "dark", className = "", children }: { tone?: TagTone; className?: string; children: ReactNode }) {
  return <span className={`rounded-md px-2 py-1 text-xs font-semibold ${TONES[tone]} ${className}`}>{children}</span>;
}
