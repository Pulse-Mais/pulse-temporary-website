import Image from 'next/image'

// ==========================================
// Destaques da noite: talk do Daniel Dias + atrações com os parceiros
// ==========================================
const SPEAKER = {
  photo: '/assents/images/foto-daniel-dias.png',
  badge: 'Talk exclusivo',
  name: 'Daniel Dias',
  highlight: '14 medalhas de ouro paralímpicas · Troféu Laureus',
  bio: 'Criado em Camanducaia (MG) e nascido com má-formação nos membros superiores e inferiores, Daniel acumulou recordes em Jogos Parapan-americanos e Campeonatos Mundiais. Hoje palestrante, empresário e gestor do Instituto Daniel Dias, ele conecta sua história de superação à pergunta da noite: que oportunidade alguém abriu para você?',
}

// dark: logo com texto claro, vai num fundo azul-escuro
// scale: zoom da logo dentro da caixa (a da Adega tem muita margem no arquivo)
const ATTRACTIONS = [
  {
    title: 'Música ao vivo',
    text: 'Sax de Elias Lima na recepção e no encerramento da noite.',
    partner: 'Elias Lima',
    logo: '/assents/logos/logo-elias-lima.png',
    dark: true,
  },
  {
    title: 'Gastronomia',
    text: 'Coquetel assinado pela By Lou Catering, com canapés, pratos quentes e sobremesa.',
    partner: 'By Lou Catering',
    logo: '/assents/logos/logo-bylou.svg',
  },
  {
    title: 'Vinhos',
    text: 'Espumante e tinto, cortesia da Adega Alentejana.',
    partner: 'Adega Alentejana',
    logo: '/assents/logos/adega-logo.svg',
    scale: 1.8,
  },
]

interface NightHighlightsProps {
  layout: 'mobile' | 'desktop'
  className?: string
}

export const NightHighlights = ({ layout, className = '' }: NightHighlightsProps) => {
  const isDesktop = layout === 'desktop'

  return (
    <div className={`flex flex-col items-center ${className}`}>
      <h2
        className={`text-center font-bold text-[#003870] ${isDesktop ? 'text-[48px] font-extrabold' : 'text-[31px] leading-[35px]'}`}
      >
        Destaques da noite
      </h2>

      {/* Bloco do palestrante: foto redonda do mesmo tamanho das fotos dos depoimentos (120px) */}
      <div
        className={`w-full border-pulsar-gold [--pulsar-fill:#FFFFFF] ${
          isDesktop
            ? 'mt-[60px] max-w-[1000px] rounded-[30px] px-[50px] py-[40px] flex flex-row items-center gap-[40px]'
            : 'mt-[30px] max-w-[330px] rounded-[20px] px-[20px] py-[28px] flex flex-col items-center text-center'
        }`}
      >
        <div className="relative w-[120px] h-[120px] rounded-full overflow-hidden shrink-0">
          <Image src={SPEAKER.photo} alt={SPEAKER.name} fill className="object-cover" />
        </div>
        <div className={isDesktop ? 'flex flex-col' : 'mt-[18px] flex flex-col items-center'}>
          <span
            className={`${isDesktop ? 'self-start' : 'self-center'} rounded-full bg-pulsar-gold px-[12px] py-[3px] font-bold uppercase tracking-[0.08em] text-[#003870] ${isDesktop ? 'text-[13px]' : 'text-[11px]'}`}
          >
            {SPEAKER.badge}
          </span>
          <h3 className={`mt-[10px] font-extrabold text-[#003870] ${isDesktop ? 'text-[32px] leading-[38px]' : 'text-[24px] leading-[28px]'}`}>
            {SPEAKER.name}
          </h3>
          <p className={`mt-[4px] font-semibold text-[#003870] ${isDesktop ? 'text-[17px]' : 'text-[13px] leading-[18px]'}`}>
            {SPEAKER.highlight}
          </p>
          <p className={`text-[#6B6D6E] ${isDesktop ? 'mt-[14px] text-[16px] leading-[26px]' : 'mt-[12px] text-[13px] leading-[19px]'}`}>
            {SPEAKER.bio}
          </p>
        </div>
      </div>

      {/* Atrações: no mobile viram coluna */}
      <div
        className={`w-full ${isDesktop ? 'mt-[30px] max-w-[1000px] grid grid-cols-3 gap-[24px]' : 'mt-[16px] max-w-[330px] flex flex-col gap-[16px]'}`}
      >
        {ATTRACTIONS.map((item) => (
          <div
            key={item.title}
            className={`border-pulsar-gold [--pulsar-fill:#FFFFFF] flex items-center justify-between gap-[14px] ${
              isDesktop ? 'rounded-[24px] p-[24px]' : 'rounded-[20px] p-[18px]'
            }`}
          >
            <div className="flex flex-col">
              <h3 className={`font-bold text-[#003870] ${isDesktop ? 'text-[20px]' : 'text-[17px]'}`}>{item.title}</h3>
              <p className={`mt-[6px] text-[#6B6D6E] ${isDesktop ? 'text-[15px] leading-[22px]' : 'text-[13px] leading-[18px]'}`}>
                {item.text}
              </p>
            </div>
            <div
              className={`relative shrink-0 overflow-hidden rounded-[12px] p-[8px] ${item.dark ? 'bg-[#003870]' : 'bg-white'} ${
                isDesktop ? 'w-[100px] h-[72px]' : 'w-[88px] h-[64px]'
              }`}
            >
              <div className="relative w-full h-full">
                <Image
                  src={item.logo}
                  alt={item.partner}
                  fill
                  className="object-contain"
                  style={{ transform: `scale(${item.scale ?? 1})` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
