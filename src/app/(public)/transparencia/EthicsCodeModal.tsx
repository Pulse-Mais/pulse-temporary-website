'use client'

import { useEffect, useRef } from 'react'
import { ETHICS_CODE, type EthicsBlock } from './codigoEtica'

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII']

const Block = ({ block }: { block: EthicsBlock }) => {
  if (typeof block === 'string') return <p>{block}</p>

  if ('bullets' in block) {
    return (
      <ul className="flex flex-col gap-[8px] pl-[4px]">
        {block.bullets.map((item) => (
          <li key={item} className="flex gap-[10px]">
            <span aria-hidden className="mt-[9px] h-[6px] w-[6px] shrink-0 rounded-full bg-[#25B957]" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    )
  }

  return (
    <ol className="flex flex-col gap-[8px] pl-[4px]">
      {block.roman.map((item, index) => (
        <li key={item} className="flex gap-[10px]">
          <span className="w-[36px] shrink-0 font-semibold text-[#003870]">{ROMAN[index]} –</span>
          <span>{item}</span>
        </li>
      ))}
    </ol>
  )
}

// Modal com o Código de Ética e Conduta (página Transparência)
export const EthicsCodeModal = ({ onClose }: { onClose: () => void }) => {
  const closeRef = useRef<HTMLButtonElement>(null)

  // Trava a rolagem da página, fecha com ESC e leva o foco para o botão de fechar
  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#00203F]/70 md:p-[32px]"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="codigo-etica-titulo"
        onClick={(event) => event.stopPropagation()}
        className="flex h-[100dvh] w-full flex-col overflow-hidden bg-white md:h-auto md:max-h-[calc(100dvh_-_64px)] md:max-w-[880px] md:rounded-[24px]"
      >
        {/* Cabeçalho fixo */}
        <div className="flex shrink-0 items-start justify-between gap-[16px] border-b border-[#E5EAF0] px-[20px] py-[20px] md:px-[40px] md:py-[28px]">
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.04em] text-[#25B957] md:text-[14px]">
              {ETHICS_CODE.organization}
            </p>
            <h2 id="codigo-etica-titulo" className="mt-[4px] text-[24px] font-bold leading-tight text-[#003870] md:text-[32px]">
              {ETHICS_CODE.title}
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Fechar"
            className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full text-[#003870] transition-colors hover:bg-[#EEF3F8]"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
              <path d="M2 2l14 14M16 2L2 16" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Conteúdo com rolagem */}
        <div className="flex-1 overflow-y-auto px-[20px] py-[24px] md:px-[40px] md:py-[32px]">
          <div className="flex flex-col gap-[32px]">
            {ETHICS_CODE.chapters.map((chapter) => (
              <section key={chapter.title}>
                <h3 className="text-[18px] font-bold leading-snug text-[#003870] md:text-[22px]">{chapter.title}</h3>
                <div className="mt-[12px] flex flex-col gap-[12px] text-[15px] leading-[24px] text-[#3D3F40] md:text-[16px] md:leading-[26px]">
                  {chapter.blocks.map((block, index) => (
                    <Block key={index} block={block} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
