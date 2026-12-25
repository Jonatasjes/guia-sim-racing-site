import type { Spec } from "@/types/product-detail";

/** Características em pares de nome e valor. Em telas largas, `columns` divide em duas colunas. */
export function SpecList({ specs, columns = false }: { specs: Spec[]; columns?: boolean }) {
  return (
    <dl className={columns ? "gap-x-10 lg:columns-2" : ""}>
      {specs.map((spec) => (
        <div key={spec.label} className="grid break-inside-avoid grid-cols-[minmax(110px,2fr)_3fr] gap-4 border-b border-line py-2.5 text-sm">
          <dt className="text-muted">{spec.label}</dt>
          <dd className="font-medium">{spec.value}</dd>
        </div>
      ))}
    </dl>
  );
}
