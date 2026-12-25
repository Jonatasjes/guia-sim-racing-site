import "server-only";

/** Variáveis de ambiente lidas só no servidor. */
export const env = {
  /** URL base da API .NET (ex.: https://localhost:7235). */
  apiUrl: process.env.API_URL ?? "https://localhost:7235",

  /** Endereço público do site, sem barra no fim. */
  siteUrl: process.env.SITE_URL ?? "http://localhost:3001",
};
