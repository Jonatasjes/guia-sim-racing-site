/** Bloco que pulsa no lugar de um conteúdo que ainda está carregando. */
export function Skeleton({ className = "" }: { className?: string }) {
  return <div aria-hidden className={`animate-pulse bg-sub ${className}`} />;
}
