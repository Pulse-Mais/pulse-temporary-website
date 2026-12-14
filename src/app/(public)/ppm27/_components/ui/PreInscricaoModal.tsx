'use client'

import { createContext, FormEvent, ReactNode, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { PRE_INSCRICAO } from '../data'

// =====================================================================
// CONTEXTO: qualquer botão de pré-inscrição da página abre o mesmo modal
// =====================================================================
const PreInscricaoContext = createContext<{ open: () => void }>({ open: () => {} })

export const PreInscricaoProvider = ({ children }: { children: ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false)
  const open = useCallback(() => setIsOpen(true), [])

  // Link direto para o formulário: /ppm27/#pre-inscricao
  useEffect(() => {
    if (window.location.hash === '#pre-inscricao') setIsOpen(true)
  }, [])

  return (
    <PreInscricaoContext.Provider value={{ open }}>
      {children}
      {isOpen && <PreInscricaoModal onClose={() => setIsOpen(false)} />}
    </PreInscricaoContext.Provider>
  )
}

// Botão que abre o modal (usado pelo PillButton quando o link é LINKS.preInscricao)
export const PreInscricaoTrigger = ({ children, className = '' }: { children: ReactNode; className?: string }) => {
  const { open } = useContext(PreInscricaoContext)
  return (
    <button type="button" onClick={open} className={className}>
      {children}
    </button>
  )
}

// =====================================================================
// VALIDAÇÃO E MÁSCARAS
// =====================================================================
type FieldName = 'nome' | 'email' | 'nascimento' | 'telefone' | 'carreira' | 'resideSp' | 'renda' | 'pessoas'
type Values = Record<FieldName, string>
type Errors = Partial<Record<FieldName, string>>

const FIELD_ORDER: FieldName[] = ['nome', 'email', 'nascimento', 'telefone', 'carreira', 'resideSp', 'renda', 'pessoas']
const EMPTY: Values = { nome: '', email: '', nascimento: '', telefone: '', carreira: '', resideSp: '', renda: '', pessoas: '' }

const onlyDigits = (value: string) => value.replace(/\D/g, '')

// 01012005 -> 01/01/2005
const maskDate = (value: string) => {
  const d = onlyDigits(value).slice(0, 8)
  if (d.length <= 2) return d
  if (d.length <= 4) return `${d.slice(0, 2)}/${d.slice(2)}`
  return `${d.slice(0, 2)}/${d.slice(2, 4)}/${d.slice(4)}`
}

// 11912345678 -> (11) 91234-5678
const maskPhone = (value: string) => {
  const d = onlyDigits(value).slice(0, 11)
  if (d.length <= 2) return d.length ? `(${d}` : ''
  if (d.length <= 7) return `(${d.slice(0, 2)}) ${d.slice(2)}`
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`
}

const isValidDate = (value: string) => {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value)
  if (!match) return false
  const [day, month, year] = [Number(match[1]), Number(match[2]), Number(match[3])]
  const date = new Date(year, month - 1, day)
  const isRealDate = date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day
  return isRealDate && year >= 1900 && date <= new Date()
}

// Celular brasileiro: DDD válido (11 a 99) + 9 dígitos começando com 9
const isValidPhone = (value: string) => /^[1-9]{2}9\d{8}$/.test(onlyDigits(value))

const validateField = (name: FieldName, raw: string): string | undefined => {
  const { errors } = PRE_INSCRICAO
  const value = raw.trim()
  if (!value) return ['carreira', 'resideSp', 'renda'].includes(name) ? errors.option : errors.required

  switch (name) {
    case 'nome':
      return value.split(/\s+/).length >= 2 ? undefined : errors.nome
    case 'email':
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value) ? undefined : errors.email
    case 'nascimento':
      return isValidDate(value) ? undefined : errors.nascimento
    case 'telefone':
      return isValidPhone(value) ? undefined : errors.telefone
    case 'pessoas': {
      const n = Number(value)
      return Number.isInteger(n) && n >= 1 && n <= 30 ? undefined : errors.pessoas
    }
    default:
      return undefined
  }
}

const validateAll = (values: Values): Errors => {
  const result: Errors = {}
  FIELD_ORDER.forEach((name) => {
    const error = validateField(name, values[name])
    if (error) result[name] = error
  })
  return result
}

// =====================================================================
// MODAL
// =====================================================================
const inputBase =
  'h-[52px] w-full rounded-[12px] border bg-white px-[16px] text-[16px] text-[#0B3B73] outline-none transition-colors placeholder:text-[#8A9BB0] focus:border-[#1AA7FF] focus:ring-2 focus:ring-[#1AA7FF]/20'

const PreInscricaoModal = ({ onClose }: { onClose: () => void }) => {
  const { fields } = PRE_INSCRICAO
  const [values, setValues] = useState<Values>(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const formRef = useRef<HTMLFormElement>(null)

  // Trava a rolagem da página, fecha com ESC e foca o primeiro campo
  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    formRef.current?.querySelector<HTMLInputElement>('input')?.focus()
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  const setValue = (name: FieldName, raw: string) => {
    const masks: Partial<Record<FieldName, (v: string) => string>> = {
      nascimento: maskDate,
      telefone: maskPhone,
      pessoas: (v) => onlyDigits(v).slice(0, 2),
    }
    const value = masks[name]?.(raw) ?? raw
    setValues((prev) => ({ ...prev, [name]: value }))
    // Depois que o erro aparece, ele some assim que o campo fica válido
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }))
  }

  const handleBlur = (name: FieldName) => {
    if (values[name]) setErrors((prev) => ({ ...prev, [name]: validateField(name, values[name]) }))
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (status === 'sending') return

    const found = validateAll(values)
    setErrors(found)
    const firstInvalid = FIELD_ORDER.find((name) => found[name])
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus()
      return
    }

    // Nomes das colunas que o destino (planilha/Apps Script) vai receber
    const payload = {
      nome: values.nome.trim(),
      email: values.email.trim(),
      data_nascimento: values.nascimento,
      telefone: values.telefone,
      carreira_tecnologia: values.carreira,
      reside_sp_rmsp: values.resideSp,
      renda_familiar: values.renda,
      pessoas_na_casa: values.pessoas,
      origem: 'LP PPM27',
    }

    if (!PRE_INSCRICAO.endpoint) {
      // Envio ainda não configurado (ver PRE_INSCRICAO.endpoint em data.ts)
      console.info('[PPM27] Pré-inscrição (não enviada, endpoint vazio):', payload)
      setStatus('success')
      return
    }

    setStatus('sending')
    try {
      await fetch(PRE_INSCRICAO.endpoint, { method: 'POST', mode: 'no-cors', body: new URLSearchParams(payload) })
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  const errorText = (name: FieldName) =>
    errors[name] ? (
      <p id={`${name}-erro`} className="mt-[6px] text-[13px] font-medium text-[#D93025]">
        {errors[name]}
      </p>
    ) : null

  const textField = (name: FieldName, props: { type?: string; inputMode?: 'email' | 'numeric' | 'tel'; autoComplete?: string }) => {
    const config = fields[name as keyof typeof fields] as { label: string; placeholder?: string }
    return (
      <div>
        <label htmlFor={`ppm27-${name}`} className="mb-[8px] block text-[15px] font-semibold text-[#0B3B73]">
          {config.label} <span className="text-[#D93025]">*</span>
        </label>
        <input
          id={`ppm27-${name}`}
          name={name}
          type={props.type ?? 'text'}
          inputMode={props.inputMode}
          autoComplete={props.autoComplete}
          placeholder={config.placeholder}
          value={values[name]}
          onChange={(event) => setValue(name, event.target.value)}
          onBlur={() => handleBlur(name)}
          required
          aria-invalid={Boolean(errors[name])}
          aria-describedby={errors[name] ? `${name}-erro` : undefined}
          className={`${inputBase} ${errors[name] ? 'border-[#D93025]' : 'border-[#C9D6E5]'}`}
        />
        {errorText(name)}
      </div>
    )
  }

  const optionField = (name: FieldName, columns = false) => {
    const config = fields[name as keyof typeof fields] as { label: string; options: string[] }
    return (
      <fieldset aria-describedby={errors[name] ? `${name}-erro` : undefined}>
        <legend className="mb-[8px] text-[15px] font-semibold text-[#0B3B73]">
          {config.label} <span className="text-[#D93025]">*</span>
        </legend>
        <div className={`grid gap-[8px] ${columns ? 'grid-cols-2' : 'grid-cols-1'}`}>
          {config.options.map((option) => (
            <label
              key={option}
              className={`flex cursor-pointer items-center gap-[12px] rounded-[12px] border px-[16px] py-[12px] text-[15px] leading-[20px] text-[#0B3B73] transition-colors has-[:checked]:border-[#0B3B73] has-[:checked]:bg-[#EAF6FF] ${
                errors[name] ? 'border-[#D93025]' : 'border-[#C9D6E5]'
              }`}
            >
              <input
                type="radio"
                name={name}
                value={option}
                checked={values[name] === option}
                onChange={() => setValue(name, option)}
                required
                className="h-[18px] w-[18px] shrink-0 accent-[#0B3B73]"
              />
              {option}
            </label>
          ))}
        </div>
        {errorText(name)}
      </fieldset>
    )
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center bg-[#04172F]/70 sm:items-center sm:p-[24px]"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="ppm27-pre-inscricao-titulo"
        onClick={(event) => event.stopPropagation()}
        className="relative max-h-[92dvh] w-full max-w-[640px] overflow-y-auto rounded-t-[24px] bg-white px-[24px] pt-[32px] pb-[32px] sm:max-h-[calc(100dvh_-_48px)] sm:rounded-[24px] lg:px-[40px] lg:pt-[40px]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar"
          className="absolute right-[16px] top-[16px] flex h-[40px] w-[40px] items-center justify-center rounded-full text-[#0B3B73] transition-colors hover:bg-[#EAF6FF]"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
            <path d="M2 2l14 14M16 2L2 16" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        </button>

        {status === 'success' ? (
          <div className="flex flex-col items-center py-[24px] text-center">
            <span className="flex h-[64px] w-[64px] items-center justify-center rounded-full bg-[#22B455]">
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M5 12.5l4.5 4.5L19 7.5" stroke="#0B3B73" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <h2 id="ppm27-pre-inscricao-titulo" className="mt-[24px] text-[24px] font-bold leading-[32px] text-[#0B3B73] lg:text-[28px]">
              {PRE_INSCRICAO.success.title}
            </h2>
            <p className="mt-[12px] max-w-[440px] text-[16px] leading-[24px] text-[#0B3B73]">{PRE_INSCRICAO.success.text}</p>
            <button
              type="button"
              onClick={onClose}
              className="mt-[32px] h-[58px] w-full rounded-full bg-[#FFC400] text-[16px] font-bold text-[#0B2F66] transition-colors hover:bg-[#FFD640] sm:w-[240px]"
            >
              {PRE_INSCRICAO.success.button}
            </button>
          </div>
        ) : (
          <>
            <h2 id="ppm27-pre-inscricao-titulo" className="pr-[40px] text-[24px] font-bold leading-[32px] text-[#0B3B73] lg:text-[28px] lg:leading-[36px]">
              {PRE_INSCRICAO.title}
            </h2>
            <p className="mt-[8px] text-[15px] leading-[22px] text-[#0B3B73]/80">{PRE_INSCRICAO.subtitle}</p>

            <form ref={formRef} onSubmit={handleSubmit} noValidate className="mt-[28px] flex flex-col gap-[20px]">
              {textField('nome', { autoComplete: 'name' })}
              {textField('email', { type: 'email', inputMode: 'email', autoComplete: 'email' })}
              <div className="grid grid-cols-1 gap-[20px] sm:grid-cols-2">
                {textField('nascimento', { inputMode: 'numeric', autoComplete: 'bday' })}
                {textField('telefone', { type: 'tel', inputMode: 'tel', autoComplete: 'tel-national' })}
              </div>
              {optionField('carreira')}
              {optionField('resideSp', true)}
              {optionField('renda')}
              {textField('pessoas', { inputMode: 'numeric' })}

              {status === 'error' && (
                <p className="rounded-[12px] bg-[#FDECEA] px-[16px] py-[12px] text-[14px] font-medium text-[#D93025]">
                  {PRE_INSCRICAO.sendError}
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'sending'}
                className="mt-[8px] h-[58px] w-full rounded-full bg-[#FFC400] text-[16px] font-bold text-[#0B2F66] transition-colors hover:bg-[#FFD640] disabled:opacity-60 lg:text-[18px]"
              >
                {status === 'sending' ? PRE_INSCRICAO.submitting : PRE_INSCRICAO.submit}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}
