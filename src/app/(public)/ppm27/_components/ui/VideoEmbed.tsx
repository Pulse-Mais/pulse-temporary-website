type VideoEmbedProps = {
  src: string
  title: string
  className?: string
}

// Vídeo do YouTube em 16:9, ocupando a largura disponível
export const VideoEmbed = ({ src, title, className = '' }: VideoEmbedProps) => (
  <div className={`relative aspect-video w-full overflow-hidden rounded-[16px] bg-[#0B3B73] ${className}`}>
    <iframe
      src={src}
      title={title}
      className="absolute inset-0 h-full w-full"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      referrerPolicy="strict-origin-when-cross-origin"
      allowFullScreen
      loading="lazy"
    />
  </div>
)
