import { ArrowLink } from "@/components/atoms";
import { FilterLink, Section, SetupCard } from "@/components/molecules";
import { routes } from "@/lib/routes";
import { setupOptions, setupsHref } from "@/lib/setups/filters";
import type { SetupCardData } from "@/types/setup";

const SHOWN = 3;
// Uma coluna por card, para a linha ficar sempre cheia.
const COLUMNS: Record<number, string> = { 1: "", 2: "sm:grid-cols-2" };

/** Setups prontos na página inicial, com atalhos por orçamento e plataforma. */
export function SetupSection({ setups }: { setups: SetupCardData[] }) {
  if (setups.length === 0) return null;

  const shown = setups.slice(0, SHOWN);
  const { budgets, platforms } = setupOptions(setups);

  return (
    <Section id="setups" title="Setups prontos" action={<ArrowLink href={routes.setups}>Ver todos</ArrowLink>}>
      <nav aria-label="Setups por orçamento e plataforma">
        <ul className="scroll-row mb-3.5 flex gap-2 max-sm:-mx-4 max-sm:px-4">
          {[...budgets, ...platforms].map((option) => (
            <li key={option.label} className="shrink-0">
              <FilterLink href={setupsHref(option.filters)}>{option.label}</FilterLink>
            </li>
          ))}
        </ul>
      </nav>
      <ul className={`grid gap-3.5 max-sm:gap-2.5 ${COLUMNS[shown.length] ?? "sm:grid-cols-2 lg:grid-cols-3"}`}>
        {shown.map((setup) => (
          <li key={setup.slug}>
            <SetupCard setup={setup} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
