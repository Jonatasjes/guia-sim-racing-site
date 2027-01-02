import { Globe } from "lucide-react";

/** Aviso ao lado do preço de que o produto vem de fora do Brasil. */
export function InternationalLabel({ className = "" }: { className?: string }) {
  return (
    <p className={`flex items-center gap-1 text-xs font-semibold ${className}`}>
      <Globe aria-hidden className="size-3.5 shrink-0" />
      Compra internacional
    </p>
  );
}
