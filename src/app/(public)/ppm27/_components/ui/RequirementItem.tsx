import { CheckBadge } from './Icons'

export const RequirementItem = ({ text, className = '' }: { text: string; className?: string }) => (
  <div className={`flex items-center gap-[16px] rounded-[20px] bg-[#F4F9FD] px-[20px] lg:px-[24px] ${className}`}>
    <CheckBadge />
    <p className="text-[16px] font-semibold leading-[24px] text-[#0B3B73]">{text}</p>
  </div>
)
