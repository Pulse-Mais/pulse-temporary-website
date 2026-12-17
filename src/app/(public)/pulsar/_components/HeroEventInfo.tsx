import Image from 'next/image'

interface Props {
  layout: 'mobile' | 'desktop'
  className?: string
}

// Linha dourada com data, horário e local, logo abaixo da pergunta do hero
export const EventDateLine = ({ layout, className = '' }: Props) => (
  <p
    className={`relative z-20 text-center font-bold text-[#FDE08B] ${
      layout === 'desktop' ? 'text-[22px] leading-[30px]' : 'text-[14px] leading-[20px]'
    } ${className}`}
  >
    01 de março de 2027 · 18h30{layout === 'desktop' ? ' · ' : <br />}MZ Arena, Vila Olímpia
  </p>
)

// Assinatura pequena abaixo do botão do hero. Pelo contrato, a MZ aparece em todos os materiais do Pulsar.
export const EventSignature = ({ layout, className = '' }: Props) => {
  const isDesktop = layout === 'desktop'

  return (
    <p
      className={`relative z-20 flex items-center justify-center gap-[6px] text-white/80 ${
        isDesktop ? 'text-[16px]' : 'text-[12px]'
      } ${className}`}
    >
      <span>
        Realização: <strong className="font-bold text-white">Pulse Mais</strong>
      </span>
      <span aria-hidden>·</span>
      <span>Parceria:</span>
      {/* Logo da MZ em branco */}
      <Image
        src="/assents/logos/logo-mz.svg"
        alt="MZ"
        width={66}
        height={34}
        className={`brightness-0 invert ${isDesktop ? 'w-[36px] h-[19px]' : 'w-[28px] h-[15px]'}`}
      />
    </p>
  )
}
