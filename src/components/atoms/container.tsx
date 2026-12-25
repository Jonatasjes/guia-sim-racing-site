import type { ComponentProps } from "react";

/** Largura máxima do conteúdo, com as margens laterais. */
export function Container({ className = "", ...props }: ComponentProps<"div">) {
  return <div className={`mx-auto w-full max-w-[1328px] px-6 max-sm:px-4 ${className}`} {...props} />;
}
