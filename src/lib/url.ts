/** Se é um link de site. Evita que um valor errado no cadastro vire um link perigoso ou quebrado. */
export function isHttpUrl(value: string | null | undefined): value is string {
  return Boolean(value && URL.canParse(value) && /^https?:$/.test(new URL(value).protocol));
}

/** Endereço do site sem o "www." (ex.: "logitechg.com"). */
export const hostOf = (url: string) => new URL(url).hostname.replace(/^www\./, "");

const VIDEO_ID = /^[\w-]{6,20}$/;

/** Id do vídeo em links do YouTube (watch, youtu.be, shorts, live e embed). Null se não reconhecer. */
export function youtubeVideoId(url: string | null | undefined): string | null {
  if (!isHttpUrl(url)) return null;

  const { hostname, pathname, searchParams } = new URL(url);
  const host = hostname.replace(/^(www|m)\./, "");
  const [first, second] = pathname.split("/").filter(Boolean);
  const id =
    host === "youtu.be"
      ? first
      : host === "youtube.com" || host === "youtube-nocookie.com"
        ? (searchParams.get("v") ?? (["embed", "shorts", "live"].includes(first) ? second : null))
        : null;

  return id && VIDEO_ID.test(id) ? id : null;
}
