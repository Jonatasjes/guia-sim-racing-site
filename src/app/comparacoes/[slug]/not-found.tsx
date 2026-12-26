import { SearchX } from "lucide-react";

import { ButtonLink, Container } from "@/components/atoms";
import { StatePanel } from "@/components/molecules";
import { routes } from "@/lib/routes";

export default function ComparisonNotFound() {
  return (
    <Container className="py-16">
      <StatePanel
        icon={<SearchX aria-hidden strokeWidth={1.75} />}
        title="Comparação não encontrada"
        description="O endereço pode estar errado ou a comparação saiu do ar."
        actions={<ButtonLink href={routes.comparisons}>Ver todas as comparações</ButtonLink>}
      />
    </Container>
  );
}
