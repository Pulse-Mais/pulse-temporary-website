import { HERO } from '../data'

export const HeroTitle = ({ className = '' }: { className?: string }) => (
  <h1 className={`font-bold text-white ${className}`}>
    {HERO.title.start}
    <span className="text-[#FFC400]">{HERO.title.highlight}</span>
  </h1>
)

export const HeroBadge = () => (
  <span className="inline-block rounded-full bg-[#25C65A] px-[20px] py-[8px] text-[13px] font-semibold text-[#0B2F66]">
    {HERO.badge}
  </span>
)
