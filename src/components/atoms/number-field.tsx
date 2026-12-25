import type { ComponentProps } from "react";

type NumberFieldProps = Omit<ComponentProps<"input">, "type" | "inputMode"> & { label: string };

/** Campo de número com o nome em cima. É de texto, para aceitar "3.000", mas abre o teclado numérico no celular. */
export function NumberField({ label, className = "", ...props }: NumberFieldProps) {
  return (
    <label className={`grid min-w-0 gap-1 text-xs text-muted ${className}`}>
      {label}
      <input
        type="text"
        inputMode="numeric"
        autoComplete="off"
        maxLength={14}
        className="min-h-11 w-full min-w-0 rounded-lg border border-strong bg-surface px-3 text-base text-foreground outline-none placeholder:text-muted focus:border-brand lg:text-sm"
        {...props}
      />
    </label>
  );
}
