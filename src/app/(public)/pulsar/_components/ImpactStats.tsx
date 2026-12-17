// ==========================================
// Impacto histórico da Pulse Mais: números em círculos dourados
// ==========================================
const STATS = [
  { value: '1.223', label: 'jovens atingidos' },
  { value: '325', label: 'jovens formados' },
  { value: '130', label: 'jovens empregados' },
]

interface ImpactStatsProps {
  layout: 'mobile' | 'desktop'
  className?: string
}

export const ImpactStats = ({ layout, className = '' }: ImpactStatsProps) => {
  const isDesktop = layout === 'desktop'

  return (
    <section className={`relative w-full flex flex-col items-center ${className}`}>
      <h2
        className={`text-center text-white ${isDesktop ? 'text-[48px] font-extrabold' : 'text-[31px] font-bold leading-[35px]'}`}
      >
        {isDesktop ? (
          'Impacto histórico da Pulse Mais'
        ) : (
          <>
            Impacto histórico
            <br />
            da Pulse Mais
          </>
        )}
      </h2>

      <ul className={`flex flex-row justify-center ${isDesktop ? 'mt-[60px] gap-[90px]' : 'mt-[34px] gap-[14px]'}`}>
        {STATS.map((stat) => (
          <li key={stat.label} className="flex flex-col items-center text-center">
            <div
              className={`bg-pulsar-gold-texture rounded-full flex items-center justify-center font-extrabold text-[#003870] ${
                isDesktop ? 'w-[220px] h-[220px] text-[56px]' : 'w-[96px] h-[96px] text-[24px]'
              }`}
            >
              {stat.value}
            </div>
            <p className={`font-semibold text-white ${isDesktop ? 'mt-[20px] text-[22px]' : 'mt-[10px] w-[96px] text-[13px] leading-[16px]'}`}>
              {stat.label}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}
