import "server-only";

import createClient from "openapi-fetch";

import { env } from "@/lib/config/env";

import type { paths } from "./schema";

/**
 * Client tipado da API .NET, sem login: só acessa os endpoints abertos ao site. Rotas, parâmetros e
 * respostas vêm de `schema.d.ts`, gerado a partir do Swagger com `npm run api:types`.
 *
 * Só roda no servidor: o browser nunca fala direto com a API.
 */
export const api = createClient<paths>({
  baseUrl: env.apiUrl,
  headers: { "Accept-Language": "pt-BR" },
});
