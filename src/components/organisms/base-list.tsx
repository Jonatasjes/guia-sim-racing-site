import { BaseCard, Section } from "@/components/molecules";
import type { BaseOption } from "@/types/home";

/** Bases e kits para escolher pela foto. */
export function BaseList({ bases }: { bases: BaseOption[] }) {
  const groups = [
    { id: "bases", title: "Bases", items: bases.filter((base) => base.productType !== "Kit") },
    { id: "kits", title: "Kits com base", items: bases.filter((base) => base.productType === "Kit") },
  ].filter((group) => group.items.length > 0);

  return groups.map(({ id, title, items }) => (
    <Section key={id} id={id} title={title}>
      <ul className="grid grid-cols-2 gap-3.5 max-sm:gap-2.5 md:grid-cols-3 lg:grid-cols-5">
        {items.map((base) => (
          <li key={base.id}>
            <BaseCard base={base} />
          </li>
        ))}
      </ul>
    </Section>
  ));
}
