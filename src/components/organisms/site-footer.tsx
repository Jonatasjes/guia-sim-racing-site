import { cacheLife } from "next/cache";
import Link from "next/link";

import { Container, Logo } from "@/components/atoms";
import { routes } from "@/lib/routes";

const LINKS = [
  { href: routes.products, label: "Produtos" },
  { href: routes.setups, label: "Setups" },
  { href: routes.comparisons, label: "Comparações" },
  { href: routes.reviews, label: "Reviews" },
  { href: routes.about, label: "Sobre" },
  { href: routes.privacy, label: "Privacidade" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-surface">
      <Container className="grid gap-4 py-8">
        <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-2">
          <Logo />
          <nav aria-label="Rodapé" className="flex flex-wrap gap-x-6">
            {LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="flex min-h-11 items-center text-sm font-medium hover:text-brand-text">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <p className="max-w-3xl text-sm text-muted">
          Alguns links são de afiliado. Podemos receber comissão, sem custo extra para você. Os preços podem mudar na loja.
        </p>
        <Copyright />
      </Container>
    </footer>
  );
}

/** Em cache para o rodapé continuar estático: o ano vira sozinho, sem publicar o site de novo. */
async function Copyright() {
  "use cache";
  cacheLife("days");

  return <p className="text-sm text-muted">© {new Date().getFullYear()} Guia Sim Racing. Todos os direitos reservados.</p>;
}
