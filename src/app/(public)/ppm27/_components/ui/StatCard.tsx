import type { CardColor } from '../data'

type StatCardProps = {
  value: string
  label: string
  color?: CardColor
  // sm: datas e dados da formação; lg: números de impacto
  size?: 'sm' | 'lg'
  className?: string
}

const colors: Record<CardColor, string> = {
  blue: 'bg-[#1AA7FF] text-[#0B3B73]',
  navy: 'bg-[#0B3B73] text-white',
  green: 'bg-[#22B455] text-[#0B3B73]',
  yellow: 'bg-[#FFC20E] text-[#0B3B73]',
}

export const StatCard = ({ value, label, color = 'blue', size = 'sm', className = '' }: StatCardProps) => {
  const isLarge = size === 'lg'

  return (
    <div className={`${colors[color]} ${isLarge ? 'rounded-[24px] p-[20px] lg:p-[24px]' : 'rounded-[20px] px-[14px] py-[22px] lg:px-[16px]'} ${className}`}>
      <p className={`font-extrabold ${isLarge ? 'text-[32px] lg:text-[44px] leading-[1.15]' : 'text-[22px] lg:text-[28px] leading-[1.2]'}`}>
        {value}
      </p>
      <p className={`font-semibold ${isLarge ? 'mt-[12px] text-[14px] lg:text-[16px]' : 'mt-[8px] text-[13px] lg:text-[14px] leading-[20px]'}`}>
        {label}
      </p>
    </div>
  )
}
