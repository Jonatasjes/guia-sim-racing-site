"use client";

import { Moon, Sun } from "lucide-react";

import { IconButton } from "@/components/atoms";
import { applyTheme } from "@/lib/theme";

/** Troca entre tema claro e escuro e guarda a escolha no navegador. O ícone certo aparece por CSS, sem piscar. */
export function ThemeToggle() {
  return (
    <IconButton
      label="Alternar tema claro e escuro"
      onClick={() => applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark")}
    >
      <Moon aria-hidden strokeWidth={1.75} className="dark:hidden" />
      <Sun aria-hidden strokeWidth={1.75} className="hidden dark:block" />
    </IconButton>
  );
}
