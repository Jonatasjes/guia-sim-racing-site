import type { ComponentProps } from "react";

type IconButtonProps = ComponentProps<"button"> & {
  /** Texto para leitores de tela e tooltip; o botão só mostra o ícone. */
  label: string;
};

export function IconButton({ label, className = "", type = "button", ...props }: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      title={label}
      className={`grid size-11 shrink-0 place-items-center rounded-lg border border-line bg-surface text-foreground hover:bg-sub [&_svg]:size-5 ${className}`}
      {...props}
    />
  );
}
