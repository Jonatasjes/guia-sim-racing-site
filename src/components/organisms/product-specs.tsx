import { ArrowLink, Heading } from "@/components/atoms";
import { ProductPhoto, Section, SpecList } from "@/components/molecules";
import { routes } from "@/lib/routes";
import type { ProductPart } from "@/types/product-detail";

type ProductSpecsProps = { id: string; title: string; parts: ProductPart[] };

/** Ficha técnica. Num kit, uma por peça, com o link de quem é vendida avulsa. */
export function ProductSpecs({ id, title, parts }: ProductSpecsProps) {
  if (parts.length === 0) return null;

  const [first, ...others] = parts;

  return (
    <Section id={id} title={title}>
      {others.length === 0 && first.quantity === 1 ? (
        <div className="rounded-xl border border-line bg-surface px-5 py-3 max-sm:px-4">
          <SpecList specs={first.specs} columns />
          <PartNotes notes={first.notes} />
        </div>
      ) : (
        <ul className="grid gap-3.5">
          {parts.map((part) => (
            <li key={part.id} className="grid gap-x-8 gap-y-4 rounded-xl border border-line bg-surface p-5 max-sm:p-4 lg:grid-cols-[240px_minmax(0,1fr)]">
              <div className="max-lg:flex max-lg:items-center max-lg:gap-4">
                <ProductPhoto {...part} decorative sizes="240px" className="h-44 rounded-lg max-lg:size-24 max-lg:shrink-0" />
                <div className="min-w-0 lg:mt-3">
                  <p className="text-xs font-semibold text-muted">
                    {part.typeLabel}
                    {part.quantity > 1 && ` · ${part.quantity} unidades`}
                  </p>
                  <Heading level={3}>{part.name}</Heading>
                  {part.slug && <ArrowLink href={routes.product(part.slug)}>Ver avulso</ArrowLink>}
                </div>
              </div>
              <div>
                <SpecList specs={part.specs} columns />
                <PartNotes notes={part.notes} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}

const PartNotes = ({ notes }: { notes: string | null }) => notes && <p className="whitespace-pre-line py-3 text-sm text-muted">{notes}</p>;
