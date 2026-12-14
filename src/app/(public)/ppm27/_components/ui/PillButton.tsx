import Link from 'next/link'
import { ReactNode } from 'react'
import { LINKS } from '../data'
import { PreInscricaoTrigger } from './PreInscricaoModal'

type PillButtonProps = {
  href: string
  children: ReactNode
  size?: 'sm' | 'md'
  fullWidth?: boolean
  className?: string
}

const sizes = {
  sm: 'h-[42px] px-[18px] text-[14px]',
  md: 'h-[58px] px-[32px] text-[18px]',
}

// Botão amarelo arredondado usado em toda a LP.
// Com href = LINKS.preInscricao, vira um botão que abre o modal de pré-inscrição.
export const PillButton = ({ href, children, size = 'md', fullWidth = false, className = '' }: PillButtonProps) => {
  const classes = `inline-flex items-center justify-center rounded-full bg-[#FFC400] font-bold text-[#0B2F66] whitespace-nowrap transition-colors hover:bg-[#FFD640] ${
    sizes[size]
  } ${fullWidth ? 'w-full' : ''} ${className}`

  if (href === LINKS.preInscricao) {
    return <PreInscricaoTrigger className={classes}>{children}</PreInscricaoTrigger>
  }

  const isExternal = href.startsWith('http')

  return (
    <Link
      href={href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      className={classes}
    >
      {children}
    </Link>
  )
}
