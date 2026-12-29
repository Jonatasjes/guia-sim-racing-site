import type { MetadataRoute } from "next";

import { env } from "@/lib/config/env";

/**
 * Tudo liberado. As páginas que não devem aparecer no Google (buscas e filtros) têm "noindex", e ele só
 * vê isso se puder abri-las: bloquear aqui teria o efeito contrário.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${env.siteUrl}/sitemap.xml`,
  };
}
