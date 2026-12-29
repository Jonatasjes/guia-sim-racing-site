"use client";

import { ErrorPanel, type ErrorPanelProps } from "@/components/organisms/error-panel";

/** Falha inesperada numa página. O cabeçalho e o rodapé continuam. */
export default function ErrorPage(props: ErrorPanelProps) {
  return <ErrorPanel {...props} />;
}
