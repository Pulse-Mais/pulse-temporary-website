import type { IconName } from '../data'

const NAVY = '#0B3B73'

// Ícones do design (32px). O "check" e o "plus" têm cores próprias.
export const Icon = ({ name, size = 32 }: { name: IconName; size?: number }) => {
  const common = { width: size, height: size, viewBox: '0 0 32 32', fill: 'none', 'aria-hidden': true }

  switch (name) {
    case 'monitor':
      return (
        <svg {...common}>
          <rect x="3" y="4" width="26" height="18" rx="3" stroke={NAVY} strokeWidth="2" />
          <path d="M16 22v5M10 28h12" stroke={NAVY} strokeWidth="2" strokeLinecap="round" />
          <path d="M13 10l-3 3 3 3M19 10l3 3-3 3" stroke={NAVY} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    case 'plus':
      return (
        <svg {...common}>
          <path d="M16 8v16M8 16h16" stroke="#FFC20E" strokeWidth="5" strokeLinecap="round" />
        </svg>
      )
    case 'arrow':
      return (
        <svg {...common}>
          <path d="M7 16h17M19 11.5l5 4.5-5 4.5" stroke={NAVY} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    case 'pin':
      return (
        <svg {...common}>
          <path
            d="M16 29s9-8.2 9-15a9 9 0 1 0-18 0c0 6.8 9 15 9 15Z"
            stroke={NAVY}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="16" cy="14" r="3.2" stroke={NAVY} strokeWidth="2" />
        </svg>
      )
    case 'check':
      return <CheckBadge size={size} />
    case 'clock':
      return (
        <svg {...common}>
          <circle cx="16" cy="16" r="13" stroke={NAVY} strokeWidth="2" />
          <path d="M16 9v7l5 3" stroke={NAVY} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
  }
}

// Círculo verde com o "✓" azul, usado nos requisitos e no card de certificação
export const CheckBadge = ({ size = 32 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden className="shrink-0">
    <circle cx="16" cy="16" r="16" fill="#22B455" />
    <path d="M9.5 16.5l4.5 5L23 9.5" stroke={NAVY} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

// "✓" solto, usado na faixa verde de aviso
export const CheckMark = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden className="shrink-0">
    <path d="M5 13l4.5 5L19 6" stroke={NAVY} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

// "+" grosso usado nos cards de curso e na decoração das seções
export const PlusSign = ({ size, color }: { size: number; color: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden className="shrink-0">
    <path d="M12 3.5v17M3.5 12h17" stroke={color} strokeWidth="5" strokeLinecap="round" />
  </svg>
)
