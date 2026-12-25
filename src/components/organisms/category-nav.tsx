import { CategoryLink, Section } from "@/components/molecules";
import type { HomeData } from "@/types/home";

/** Atalhos de categoria. No celular, rolam para o lado. */
export function CategoryNav({ categories }: Pick<HomeData, "categories">) {
  if (categories.length === 0) return null;

  return (
    <Section id="categorias" title="Explore por categoria">
      <ul className="scroll-row flex gap-2.5 max-sm:-mx-4 max-sm:px-4">
        {categories.map((category) => (
          <li key={category.type} className="flex-1">
            <CategoryLink {...category} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
