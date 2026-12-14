import { PlusMarks } from './PlusMarks'

type SectionHeaderProps = {
  eyebrow: string
  title: string
  theme?: 'light' | 'dark'
  // desktop: "+" à direita do título; mobile: "+" abaixo do título
  layout?: 'desktop' | 'mobile'
  withPlus?: boolean
}

// Rótulo pequeno em caixa alta + título da seção (+ decoração opcional)
export const SectionHeader = ({ eyebrow, title, theme = 'light', layout = 'desktop', withPlus = true }: SectionHeaderProps) => {
  const isDark = theme === 'dark'
  const isDesktop = layout === 'desktop'

  return (
    <div className={isDesktop ? 'flex items-end justify-between gap-6' : ''}>
      <div>
        <p className={`text-[13px] font-semibold uppercase ${isDark ? 'text-[#FFC20E]' : 'text-[#0B3B73]'}`}>{eyebrow}</p>
        <h2
          className={`font-bold ${isDark ? 'text-white' : 'text-[#0B3B73]'} ${
            isDesktop ? 'mt-[14px] text-[44px] leading-[54px]' : 'mt-[12px] text-[28px] leading-[38px]'
          }`}
        >
          {title}
        </h2>
      </div>
      {withPlus && <PlusMarks className={isDesktop ? 'mb-[22px] shrink-0' : 'mt-[16px]'} />}
    </div>
  )
}
