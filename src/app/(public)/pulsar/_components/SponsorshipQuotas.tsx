'use client'
import { useState } from 'react'
import { CTAButton } from '@/components/UI/CTAButton'

// ==========================================
// Patrocínio empresarial: cotas para empresas
// ==========================================
const SPONSOR_EMAIL = 'edu@pulsemais.org.br'
const SPONSOR_PHONE = '(11) 91764-5950'
const SPONSOR_SUBJECT = 'Patrocínio Pulsar 2027'
const SPONSOR_MESSAGE = 'Olá! Tenho interesse em patrocinar o Pulsar 2027 e gostaria de saber mais sobre as cotas.'
const enc = encodeURIComponent

// "mailto:" só funciona com um app de e-mail instalado; quem usa e-mail no navegador ficaria com a página em branco.
// Por isso o botão abre opções que funcionam em qualquer caso.
const CONTACT_OPTIONS = [
  {
    label: 'Gmail',
    href: `https://mail.google.com/mail/?view=cm&fs=1&to=${SPONSOR_EMAIL}&su=${enc(SPONSOR_SUBJECT)}&body=${enc(SPONSOR_MESSAGE)}`,
  },
  {
    label: 'Outlook',
    href: `https://outlook.office.com/mail/deeplink/compose?to=${SPONSOR_EMAIL}&subject=${enc(SPONSOR_SUBJECT)}&body=${enc(SPONSOR_MESSAGE)}`,
  },
  {
    label: 'WhatsApp',
    href: `https://wa.me/5511917645950?text=${enc(SPONSOR_MESSAGE)}`,
  },
]

const QUOTAS = [
  { name: 'Apoio', price: 'R$ 3.000', count: '= 1', impact: 'jovem capacitado' },
  { name: 'Semente', price: 'R$ 15.000', count: '= 5', impact: 'jovens capacitados' },
  { name: 'Catalisador', price: 'R$ 30.000', count: '= 10', impact: 'jovens capacitados' },
  { name: 'Protagonista', price: 'R$ 60.000', count: '= 20', impact: 'jovens capacitados' },
]

interface SponsorshipQuotasProps {
  layout: 'mobile' | 'desktop'
  className?: string
}

export const SponsorshipQuotas = ({ layout, className = '' }: SponsorshipQuotasProps) => {
  const isDesktop = layout === 'desktop'
  const [isOpen, setIsOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SPONSOR_EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      // Sem acesso à área de transferência: o e-mail continua visível abaixo para copiar à mão
    }
  }

  return (
    <section className={`relative w-full flex flex-col items-center ${className}`}>
      <h2
        className={`text-center text-white ${isDesktop ? 'text-[48px] font-extrabold' : 'text-[31px] font-bold leading-[35px]'}`}
      >
        {isDesktop ? (
          'Sua empresa no Pulsar 2027'
        ) : (
          <>
            Sua empresa
            <br />
            no Pulsar 2027
          </>
        )}
      </h2>

      <div
        className={`w-full ${isDesktop ? 'mt-[60px] max-w-[1100px] grid grid-cols-4 gap-[24px]' : 'mt-[34px] max-w-[330px] grid grid-cols-2 gap-[12px]'}`}
      >
        {QUOTAS.map((quota) => (
          <div
            key={quota.name}
            className={`border-pulsar-gold flex flex-col items-center justify-center text-center text-white ${
              isDesktop ? 'rounded-[24px] min-h-[180px] px-[16px] py-[28px]' : 'rounded-[20px] min-h-[128px] px-[10px] py-[18px]'
            }`}
          >
            <h3 className={`font-extrabold uppercase tracking-[0.08em] text-[#FDE08B] ${isDesktop ? 'text-[18px]' : 'text-[13px]'}`}>
              {quota.name}
            </h3>
            <p className={`font-bold ${isDesktop ? 'mt-[12px] text-[32px]' : 'mt-[8px] text-[21px]'}`}>{quota.price}</p>
            <p className={`text-white/80 ${isDesktop ? 'mt-[8px] text-[15px]' : 'mt-[6px] text-[11px] leading-[14px]'}`}>
              {quota.count}
              {isDesktop ? ' ' : <br />}
              {quota.impact}
            </p>
          </div>
        ))}
      </div>

      <CTAButton
        variant={isDesktop ? 'gold-lg' : 'gold'}
        onClick={() => setIsOpen((open) => !open)}
        className={isDesktop ? 'mt-[50px]' : 'mt-[30px]'}
      >
        Quero patrocinar
      </CTAButton>

      {/* Opções de contato (abre ao clicar em "Quero patrocinar") */}
      {isOpen && (
        <div
          className={`w-full border-pulsar-gold flex flex-col items-center text-center text-white ${
            isDesktop ? 'mt-[24px] max-w-[542px] rounded-[24px] px-[32px] py-[24px]' : 'mt-[16px] max-w-[330px] rounded-[20px] px-[16px] py-[18px]'
          }`}
        >
          <p className={isDesktop ? 'text-[16px]' : 'text-[13px]'}>Como prefere falar com a gente?</p>
          <div className={`flex flex-wrap justify-center ${isDesktop ? 'mt-[16px] gap-[12px]' : 'mt-[12px] gap-[8px]'}`}>
            {CONTACT_OPTIONS.map((option) => (
              <a
                key={option.label}
                href={option.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`rounded-[50px] bg-white font-bold text-[#003870] transition-colors hover:bg-[#FCF3D6] ${
                  isDesktop ? 'px-[22px] py-[10px] text-[15px]' : 'px-[16px] py-[8px] text-[12px]'
                }`}
              >
                {option.label}
              </a>
            ))}
            <button
              type="button"
              onClick={copyEmail}
              className={`rounded-[50px] border border-white/60 font-bold text-white transition-colors hover:bg-white/10 ${
                isDesktop ? 'px-[22px] py-[10px] text-[15px]' : 'px-[16px] py-[8px] text-[12px]'
              }`}
            >
              {copied ? 'E-mail copiado!' : 'Copiar e-mail'}
            </button>
          </div>
        </div>
      )}

      <p className={`text-center text-white/80 ${isDesktop ? 'mt-[20px] text-[18px]' : 'mt-[14px] text-[13px]'}`}>
        <span className="select-all">{SPONSOR_EMAIL}</span>
        {' · '}
        <a href="tel:+5511917645950" className="underline-offset-4 hover:underline">
          {SPONSOR_PHONE}
        </a>
      </p>
    </section>
  )
}
