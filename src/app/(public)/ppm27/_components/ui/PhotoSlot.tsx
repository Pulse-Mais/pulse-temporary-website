import Image from 'next/image'

type PhotoSlotProps = {
  src: string
  alt: string
  className?: string
}

// Foto arredondada. Sem caminho definido em data.ts, mostra um bloco reservado.
export const PhotoSlot = ({ src, alt, className = '' }: PhotoSlotProps) => (
  <div className={`relative w-full overflow-hidden rounded-[24px] ${src ? '' : 'bg-white/10'} ${className}`}>
    {src ? (
      <Image src={src} alt={alt} fill className="object-cover" />
    ) : (
      <span className="absolute inset-0 flex items-center justify-center text-[14px] text-white/60">Foto</span>
    )}
  </div>
)
