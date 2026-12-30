import { Layers } from "lucide-react";

import { ButtonLink, Container } from "@/components/atoms";
import { StatePanel } from "@/components/molecules";
import { routes } from "@/lib/routes";

export default function SetupNotFound() {
  return (
    <Container className="py-16">
      <StatePanel
        icon={<Layers aria-hidden strokeWidth={1.75} />}
        title="Setup não encontrado"
        description="Ele pode ter saído do ar ou mudado de endereço."
        actions={<ButtonLink href={routes.setups}>Ver os setups</ButtonLink>}
      />
    </Container>
  );
}
