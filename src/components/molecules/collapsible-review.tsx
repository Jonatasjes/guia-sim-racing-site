"use client";

import { ChevronDown } from "lucide-react";
import { useId, useRef, useState } from "react";

import { Button } from "@/components/atoms";

type CollapsibleReviewProps = {
  /** HTML já limpo. */
  html: string;
  /** Mostra mais linhas em telas largas, para acompanhar a altura do vídeo ao lado. */
  besideVideo: boolean;
};

/** Texto do review fechado, com só o começo à mostra. */
export function CollapsibleReview({ html, besideVideo }: CollapsibleReviewProps) {
  const [open, setOpen] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const contentId = useId();

  function toggle() {
    // Ao fechar um texto longo, volta ao título da seção em vez de deixar a pessoa perdida no fim da página.
    if (open) boxRef.current?.closest("section")?.scrollIntoView({ block: "start" });
    setOpen(!open);
  }

  return (
    <div ref={boxRef}>
      <div
        id={contentId}
        // Fechado, os links da parte escondida não recebem foco.
        inert={!open}
        className={`rich-text ${open ? "" : `max-h-32 overflow-hidden mask-b-from-20% ${besideVideo ? "lg:max-h-72 lg:mask-b-from-60%" : ""}`}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
      <Button variant="secondary" aria-expanded={open} aria-controls={contentId} onClick={toggle} className="mt-4">
        {open ? "Fechar review" : "Ler review completo"}
        <ChevronDown aria-hidden className={open ? "rotate-180" : ""} />
      </Button>
    </div>
  );
}
