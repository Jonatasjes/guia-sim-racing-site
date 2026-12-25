import { Container, Eyebrow, Heading } from "@/components/atoms";
import { SearchForm } from "@/components/molecules";

/** Topo da página inicial: o que é o site e a busca. */
export function HomeHero() {
  return (
    <section className="relative overflow-hidden border-b border-line bg-surface">
      <div aria-hidden className="brand-stripes absolute inset-y-0 right-0 w-2/5 max-sm:opacity-50" />
      <Container className="relative py-9 max-sm:py-7">
        <Eyebrow className="mb-3 text-muted">
          <span aria-hidden className="h-[3px] w-6 -skew-x-[27deg] bg-brand" />
          Guia de equipamentos
        </Eyebrow>
        <Heading level={1} className="max-w-3xl text-balance">
          Encontre o equipamento certo para o seu cockpit
        </Heading>
        <p className="mt-3 max-w-3xl text-lg text-muted max-sm:text-base">
          Compare, veja o que funciona com o que você já tem e descubra onde está mais barato.
        </p>
        <SearchForm className="mt-6 max-w-2xl" />
      </Container>
    </section>
  );
}
