import { Signpost } from "lucide-react";
import type { Metadata } from "next";

import { ButtonLink, Container } from "@/components/atoms";
import { StatePanel } from "@/components/molecules";
import { routes } from "@/lib/routes";

export const metadata: Metadata = { title: "Página não encontrada" };

export default function NotFound() {
  return (
    <Container className="py-16">
      <StatePanel
        icon={<Signpost aria-hidden strokeWidth={1.75} />}
        title="Esta página não existe"
        description="O endereço pode ter mudado ou a página ainda não está pronta."
        actions={<ButtonLink href={routes.home}>Voltar ao início</ButtonLink>}
      />
    </Container>
  );
}
