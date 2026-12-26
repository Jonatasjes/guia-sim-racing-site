import { ArrowLink } from "@/components/atoms";
import { ComparisonCard, Section } from "@/components/molecules";
import { routes } from "@/lib/routes";
import type { ComparisonCardData } from "@/types/home";

// Uma coluna por card, para a linha ficar sempre cheia.
const COLUMNS: Record<number, string> = { 1: "", 2: "sm:grid-cols-2", 3: "sm:grid-cols-2 lg:grid-cols-3" };

type ComparisonSectionProps = { comparisons: ComparisonCardData[]; title?: string };

export function ComparisonSection({ comparisons, title = "Comparações" }: ComparisonSectionProps) {
  if (comparisons.length === 0) return null;

  return (
    <Section id="comparacoes" title={title} action={<ArrowLink href={routes.comparisons}>Ver todas</ArrowLink>}>
      <ul className={`grid gap-3.5 max-sm:gap-2.5 ${COLUMNS[comparisons.length] ?? "sm:grid-cols-2 lg:grid-cols-4"}`}>
        {comparisons.map((comparison) => (
          <li key={comparison.slug}>
            <ComparisonCard comparison={comparison} wide={comparisons.length === 1} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
