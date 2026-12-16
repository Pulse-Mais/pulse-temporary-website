import { PlusSign } from './Icons'

type CourseCardProps = {
  title: string
  duration: string
  details: string[]
  className?: string
}

export const CourseCard = ({ title, duration, details, className = '' }: CourseCardProps) => (
  <div className={`flex flex-col rounded-[24px] bg-[#FFC20E] p-[28px] text-[#0B3B73] ${className}`}>
    <div className="flex justify-end">
      <PlusSign size={26} color="#0B3B73" />
    </div>
    {/* Altura mínima de 2 linhas, para os detalhes ficarem alinhados entre os cards */}
    <h3 className="mt-[30px] text-[22px] lg:text-[24px] font-bold leading-[34px] lg:min-h-[68px]">{title}</h3>
    <span className="mt-[20px] self-start rounded-full bg-white px-[14px] py-[4px] text-[14px] font-semibold">
      Duração: {duration}
    </span>
    <div className="mt-[22px] flex flex-col gap-[8px] text-[16px] leading-[22px]">
      {details.map((line) => {
        // Rótulo antes dos dois-pontos (Período, Modalidade, Objetivo) em negrito
        const sep = line.indexOf(':')
        return (
          <p key={line}>
            {sep > 0 ? (
              <>
                <strong className="font-bold">{line.slice(0, sep + 1)}</strong>
                {line.slice(sep + 1)}
              </>
            ) : (
              line
            )}
          </p>
        )
      })}
    </div>
  </div>
)
