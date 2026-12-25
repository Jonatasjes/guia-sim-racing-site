import "server-only";

import { unstable_rethrow } from "next/navigation";

import { env } from "@/lib/config/env";

/**
 * Null no lugar do erro quando a API falha, para a página abrir mesmo assim.
 *
 * As funções com "use cache" lançam erro em vez de devolver null, porque um erro não fica guardado: a
 * próxima visita tenta de novo.
 */
export async function orNull<T>(name: string, load: () => Promise<T>): Promise<T | null> {
  try {
    return await load();
  } catch (error) {
    // Erros internos do Next (ex.: a pré-renderização interrompendo a chamada) não são falha da API.
    unstable_rethrow(error);
    console.error(`[${name}] Falha ao chamar a API em ${env.apiUrl}`, error);
    return null;
  }
}
