import type { Metadata } from "next";
import { Geist } from "next/font/google";

import "./globals.css";

import { SiteTemplate } from "@/components/templates";
import { env } from "@/lib/config/env";
import { themeInitScript } from "@/lib/theme";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

const DESCRIPTION =
  "Guia de equipamentos de sim racing: compare bases, volantes, pedais e câmbios, veja o que é compatível e onde está mais barato.";

export const metadata: Metadata = {
  metadataBase: new URL(env.siteUrl),
  title: { default: "Guia Sim Racing", template: "%s | Guia Sim Racing" },
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Guia Sim Racing",
    title: "Guia Sim Racing",
    description: DESCRIPTION,
    images: [{ url: "/banner.jpg", width: 1344, height: 756, alt: "Guia Sim Racing" }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      data-theme="light"
      // A rolagem suave vale para âncoras; ao trocar de página, o Next sobe direto ao topo.
      data-scroll-behavior="smooth"
      // O script abaixo troca o data-theme antes da hidratação.
      suppressHydrationWarning
      className={`${geistSans.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-full flex-col">
        <SiteTemplate>{children}</SiteTemplate>
      </body>
    </html>
  );
}
