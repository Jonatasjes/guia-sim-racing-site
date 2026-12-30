"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { IconButton } from "@/components/atoms";

export type NavItem = { href: string; label: string };

/** Menu do celular e do tablet. Fecha ao escolher um item, com Esc ou tocando fora. */
export function MobileMenu({ items }: { items: NavItem[] }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const close = (event: Event) => {
      if (event instanceof KeyboardEvent ? event.key === "Escape" : !ref.current?.contains(event.target as Node)) setOpen(false);
    };

    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  return (
    <div ref={ref} className="lg:hidden">
      <IconButton label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} aria-controls="menu-celular" onClick={() => setOpen(!open)}>
        {open ? <X aria-hidden strokeWidth={1.75} /> : <Menu aria-hidden strokeWidth={1.75} />}
      </IconButton>
      <nav
        id="menu-celular"
        aria-label="Menu principal"
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-line bg-surface px-4 py-2 shadow-lg"
      >
        {items.map((item) => (
          <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="flex min-h-12 items-center font-medium">
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
