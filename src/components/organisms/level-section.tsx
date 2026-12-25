import { LevelLink, Section } from "@/components/molecules";
import type { HomeData } from "@/types/home";

/** Atalhos por experiência. Em telas menores, rolam para o lado. */
export function LevelSection({ levels }: Pick<HomeData, "levels">) {
  if (levels.length === 0) return null;

  return (
    <Section id="niveis" title="Por onde começar">
      <ul className="scroll-row flex gap-3 max-sm:-mx-4 max-sm:px-4">
        {levels.map((level) => (
          <li key={level.level} className="shrink-0 lg:flex-1 lg:basis-0">
            <LevelLink {...level} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
