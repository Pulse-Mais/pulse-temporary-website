import type { IconName } from '../data'
import { Icon } from './Icons'

type FeatureCardProps = {
  icon: IconName
  title: string
  texts: string[]
  // sm: "O que você terá"; lg: "Como funciona na prática"
  size?: 'sm' | 'lg'
  className?: string
}

// Card branco com ícone, título e textos
export const FeatureCard = ({ icon, title, texts, size = 'sm', className = '' }: FeatureCardProps) => {
  const isLarge = size === 'lg'

  return (
    <div className={`bg-white rounded-[24px] p-[28px] ${className}`}>
      <Icon name={icon} />
      <h3
        className={`font-bold text-[#0B3B73] ${
          isLarge ? 'mt-[24px] text-[22px] lg:text-[24px] leading-[34px]' : 'mt-[14px] text-[20px] leading-[28px]'
        }`}
      >
        {title}
      </h3>
      <div className={`flex flex-col gap-[8px] text-[#0B3B73] ${isLarge ? 'mt-[24px] text-[16px] leading-[22px]' : 'mt-[8px] text-[14px] leading-[20px]'}`}>
        {texts.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </div>
    </div>
  )
}
