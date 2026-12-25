import "server-only";

import sanitizeHtml from "sanitize-html";

/**
 * Deixa só as marcações que o editor do admin produz. O resto (scripts, estilos, iframes...) sai, mesmo
 * que tenha entrado por outro caminho.
 */
const OPTIONS: sanitizeHtml.IOptions = {
  // h1 e h2 já são da página: os títulos do texto descem um nível.
  allowedTags: ["h3", "h4", "p", "br", "strong", "em", "u", "s", "ul", "ol", "li", "blockquote", "a", "hr"],
  allowedAttributes: { a: ["href", "target", "rel"] },
  allowedSchemes: ["http", "https", "mailto"],
  transformTags: {
    h2: "h3",
    h3: "h4",
    b: "strong",
    i: "em",
    a: sanitizeHtml.simpleTransform("a", { target: "_blank", rel: "noopener nofollow" }),
  },
};

const isHtml = (text: string) => /<\/?[a-z][\s\S]*?>/i.test(text);

const escapeHtml = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Textos antigos não têm marcação: linhas em branco separam os parágrafos. */
const plainToHtml = (text: string) =>
  text
    .split(/\n\s*\n/)
    .map((paragraph) => `<p>${escapeHtml(paragraph.trim())}</p>`)
    .join("")
    .replace(/\n/g, "<br>");

/** HTML do review pronto para exibir. Vazio quando não há texto. */
export function toReviewHtml(content: string | null | undefined): string {
  const text = content?.trim();
  if (!text) return "";

  const html = sanitizeHtml(isHtml(text) ? text : plainToHtml(text), OPTIONS);
  // O editor vazio salva "<p></p>": sem nenhum texto, não há review.
  return html.replace(/<[^>]*>/g, "").trim() ? html : "";
}
