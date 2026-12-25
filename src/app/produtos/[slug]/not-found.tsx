import { SearchX } from "lucide-react";

import { ButtonLink, Container } from "@/components/atoms";
import { StatePanel } from "@/components/molecules";
import { routes } from "@/lib/routes";

export default function ProductNotFound() {
  return (
    <Container className="py-16">
      <StatePanel
        icon={<SearchX aria-hidden strokeWidth={1.75} />}
        title="Produto não encontrado"
        description="O endereço pode estar errado ou o produto saiu do catálogo."
        actions={<ButtonLink href={routes.products}>Ver todos os produtos</ButtonLink>}
      />
    </Container>
  );
}
