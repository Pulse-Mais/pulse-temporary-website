import { FOOTER_TEXT } from '../data'

// No design, o rodapé desktop é só a faixa azul; o mobile traz o texto
export const Footer = ({ layout = 'desktop' }: { layout?: 'desktop' | 'mobile' }) => (
  <footer className="w-full bg-[#0B3B73]">
    {layout === 'mobile' ? (
      <p className="px-[24px] py-[36px] text-[14px] text-white/90">{FOOTER_TEXT}</p>
    ) : (
      <div className="h-[100px]" />
    )}
  </footer>
)
