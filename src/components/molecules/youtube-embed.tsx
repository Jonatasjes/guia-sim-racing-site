/** Vídeo do YouTube, no domínio que não grava cookies antes do play. */
export function YouTubeEmbed({ videoId, title }: { videoId: string; title: string }) {
  return (
    <iframe
      src={`https://www.youtube-nocookie.com/embed/${videoId}`}
      title={title}
      loading="lazy"
      // O YouTube recusa o vídeo (erro 153) se não souber de qual site ele foi aberto.
      referrerPolicy="strict-origin-when-cross-origin"
      allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen
      className="aspect-video w-full rounded-xl border border-line bg-sub"
    />
  );
}
