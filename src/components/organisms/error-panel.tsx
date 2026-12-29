"use client";

import { RotateCw, TriangleAlert } from "lucide-react";
import { useEffect } from "react";

import { Button, buttonClassName, Container } from "@/components/atoms";
import { StatePanel } from "@/components/molecules/state-panel";
import { routes } from "@/lib/routes";

export type ErrorPanelProps = {
  error: unknown;
  /** Busca os dados e monta a página de novo. */
  retry: () => void;
};

/** Aviso de falha inesperada, usado pelas páginas de erro do Next. */
export function ErrorPanel({ error, retry }: ErrorPanelProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  const digest = error instanceof Error && "digest" in error ? String(error.digest ?? "") : "";

  return (
    <Container className="py-16">
      <div role="alert">
        <StatePanel
          icon={<TriangleAlert aria-hidden strokeWidth={1.75} />}
          title="Algo deu errado"
          description="Não foi possível abrir esta página. Tente de novo em alguns instantes."
          actions={
            <div className="flex flex-wrap justify-center gap-3">
              <Button onClick={() => retry()}>
                <RotateCw aria-hidden />
                Tentar de novo
              </Button>
              {/* Link comum, e não o do Next: recarrega tudo, então funciona mesmo se o erro foi na própria home. */}
              <a href={routes.home} className={buttonClassName("secondary")}>
                Voltar ao início
              </a>
            </div>
          }
        />
      </div>
      {/* O mesmo código aparece no log do servidor, junto do erro completo. */}
      {digest && <p className="mt-4 text-center text-xs text-muted">Código do erro: {digest}</p>}
    </Container>
  );
}
