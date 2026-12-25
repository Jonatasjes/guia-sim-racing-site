/**
 * Endereço de uma imagem do catálogo. A API guarda o nome do arquivo que está em public/images
 * ("/moza-r5.webp" → "/images/moza-r5.webp") ou um link completo, que fica como está.
 */
export const toImageUrl = (link: string) =>
  isExternal(link) || link.startsWith("/images/") ? link : `/images${link.startsWith("/") ? "" : "/"}${link}`;

/** Imagem de outro site: não passa pela otimização do Next, que exigiria liberar cada domínio. */
export const isExternal = (link: string) => /^https?:\/\//i.test(link);
