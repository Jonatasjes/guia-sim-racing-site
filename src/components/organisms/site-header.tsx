import Link from "next/link";

import { Container, Logo } from "@/components/atoms";
import { MobileMenu, SearchButton, ThemeToggle, type NavItem } from "@/components/molecules";
import { routes } from "@/lib/routes";

const NAV: NavItem[] = [
  { href: routes.products, label: "Produtos" },
  { href: routes.setups, label: "Setups" },
  { href: routes.comparisons, label: "Comparações" },
  { href: routes.reviews, label: "Reviews" },
  { href: routes.compatibility, label: "Compatibilidade" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-surface">
      <Container className="flex h-[72px] items-center gap-10 max-sm:h-16 max-sm:gap-2">
        <Logo />
        <nav aria-label="Menu principal" className="flex gap-6 max-lg:hidden">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="flex min-h-11 items-center text-sm font-medium hover:text-brand-text">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex gap-2 max-sm:gap-1.5">
          <SearchButton />
          <ThemeToggle />
          <MobileMenu items={NAV} />
        </div>
      </Container>
    </header>
  );
}
