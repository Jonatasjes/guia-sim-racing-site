import { SearchX } from "lucide-react";

import { ButtonLink, Container } from "@/components/atoms";
import { StatePanel } from "@/components/molecules";
import { routes } from "@/lib/routes";

export default function ReviewNotFound() {
  return (
    <Container className="py-16">
      <StatePanel
        icon={<SearchX aria-hidden strokeWidth={1.75} />}
        title="Review não encontrado"
        description="O endereço pode estar errado ou o review saiu do ar."
        actions={<ButtonLink href={routes.reviews}>Ver todos os reviews</ButtonLink>}
      />
    </Container>
  );
}
