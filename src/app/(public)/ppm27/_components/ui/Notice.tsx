import { CheckMark } from './Icons'

// Faixa verde com "✓" (seção "Como funciona")
export const NoticeBar = ({ text, className = '' }: { text: string; className?: string }) => (
  <div className={`flex items-center gap-[12px] rounded-[12px] bg-[#22B455] px-[20px] lg:px-[24px] ${className}`}>
    <CheckMark />
    <p className="font-semibold text-[#0B3B73] text-[18px] leading-[28px]">{text}</p>
  </div>
)
