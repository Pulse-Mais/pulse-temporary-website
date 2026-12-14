'use client'

import { useState } from 'react'

type FaqListProps = {
  items: { question: string; answer: string }[]
  className?: string
}

// Acordeão de perguntas (cards brancos sobre o azul-escuro). A primeira começa aberta.
export const FaqList = ({ items, className = '' }: FaqListProps) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div className={`flex flex-col gap-[16px] ${className}`}>
      {items.map((item, index) => {
        const isOpen = openIndex === index

        return (
          <div key={item.question} className="rounded-[20px] bg-white text-[#0B3B73]">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : index)}
              aria-expanded={isOpen}
              className={`flex w-full items-center justify-between gap-[16px] px-[20px] lg:px-[24px] text-left ${
                isOpen ? 'pt-[16px] pb-[6px]' : 'min-h-[56px] py-[14px]'
              }`}
            >
              <span className="text-[15px] lg:text-[16px] font-bold leading-[24px]">{item.question}</span>
              <span aria-hidden className="relative h-[12px] w-[12px] shrink-0">
                <span className="absolute left-0 top-1/2 h-[2.5px] w-full -translate-y-1/2 rounded-full bg-[#0B3B73]" />
                <span
                  className={`absolute left-1/2 top-0 h-full w-[2.5px] -translate-x-1/2 rounded-full bg-[#0B3B73] transition-transform ${
                    isOpen ? 'scale-y-0' : 'scale-y-100'
                  }`}
                />
              </span>
            </button>
            {isOpen && <p className="px-[20px] lg:px-[24px] pb-[16px] text-[15px] lg:text-[16px] leading-[24px]">{item.answer}</p>}
          </div>
        )
      })}
    </div>
  )
}
