import type { ComponentProps } from "react";

type CheckboxProps = Omit<ComponentProps<"input">, "type"> & { label: string };

/** Caixa de seleção com o texto ao lado; a linha toda é clicável. */
export function Checkbox({ label, className = "", ...props }: CheckboxProps) {
  return (
    <label className={`flex min-h-9 cursor-pointer items-center gap-2.5 text-sm hover:text-brand-text max-lg:min-h-11 ${className}`}>
      <input type="checkbox" className="size-4 shrink-0 cursor-pointer accent-brand" {...props} />
      {label}
    </label>
  );
}
