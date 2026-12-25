/** Atalhos para as seções da página. */
export function SectionNav({ sections }: { sections: { id: string; label: string }[] }) {
  return (
    <nav aria-label="Nesta página" className="scroll-row border-y border-line max-sm:-mx-4 max-sm:px-4">
      <ul className="flex gap-x-7">
        {sections.map((section) => (
          <li key={section.id} className="shrink-0 snap-start">
            <a href={`#${section.id}`} className="flex min-h-12 items-center text-sm font-semibold hover:text-brand-text">
              {section.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
