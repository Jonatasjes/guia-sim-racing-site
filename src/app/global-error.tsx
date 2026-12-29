"use client";

import { useEffect } from "react";

import "./globals.css";

import { ErrorPanel, type ErrorPanelProps } from "@/components/organisms/error-panel";
import { restoreTheme } from "@/lib/theme";

/** Falha no layout, no cabeçalho ou no rodapé. Substitui a página inteira, por isso tem html e body próprios. */
export default function GlobalError(props: ErrorPanelProps) {
  useEffect(restoreTheme, []);

  return (
    <html lang="pt-BR" data-theme="light" suppressHydrationWarning className="h-full antialiased">
      <body className="flex min-h-full flex-col justify-center">
        <title>Algo deu errado | Guia Sim Racing</title>
        <main>
          <ErrorPanel {...props} />
        </main>
      </body>
    </html>
  );
}
