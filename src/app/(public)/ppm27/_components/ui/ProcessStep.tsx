type ProcessStepProps = {
  number: string
  title: string
  text: string
  date: string
  layout?: 'desktop' | 'mobile'
  className?: string
}

export const ProcessStep = ({ number, title, text, date, layout = 'desktop', className = '' }: ProcessStepProps) => {
  const isDesktop = layout === 'desktop'

  return (
    <div className={`bg-white rounded-[24px] px-[24px] text-[#0B3B73] ${isDesktop ? 'py-[24px]' : 'py-[30px]'} ${className}`}>
      <p className="text-[32px] font-extrabold leading-[40px]">{number}</p>
      <h3 className={`text-[20px] font-bold leading-[28px] ${isDesktop ? 'mt-[14px]' : 'mt-[20px]'}`}>{title}</h3>
      <p className={`text-[16px] leading-[22px] ${isDesktop ? 'mt-[36px]' : 'mt-[8px]'}`}>{text}</p>
      <p className="mt-[10px] text-[16px] font-semibold leading-[24px]">{date}</p>
    </div>
  )
}

// Seta entre as etapas: → no desktop, ↓ no mobile
export const StepArrow = ({ direction = 'right' }: { direction?: 'right' | 'down' }) => (
  <svg
    aria-hidden
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    className={`shrink-0 ${direction === 'down' ? 'rotate-90' : ''}`}
  >
    <path d="M2 10h15M12.5 5.5L17 10l-4.5 4.5" stroke="#0B3B73" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)
