import type { ComponentProps } from "react";

export type ButtonVariant = "primary" | "secondary";

const BASE =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0";

const VARIANTS: Record<ButtonVariant, string> = {
  primary: "bg-brand text-white hover:bg-[#c91f2e]",
  secondary: "border border-line bg-surface text-foreground hover:bg-sub",
};

/** Classes de um botão, compartilhadas com o ButtonLink. */
export const buttonClassName = (variant: ButtonVariant = "primary") => `${BASE} ${VARIANTS[variant]}`;

type ButtonProps = ComponentProps<"button"> & { variant?: ButtonVariant };

export function Button({ variant = "primary", className = "", type = "button", ...props }: ButtonProps) {
  return <button type={type} className={`${buttonClassName(variant)} ${className}`} {...props} />;
}
