import { PlusSign } from './Icons'

// Sequência de "+" coloridos da marca.
// "section": tamanhos crescentes (títulos das seções); "edital": 4 iguais sobre o azul-escuro.
const VARIANTS = {
  section: [
    { color: '#0B3B73', size: 18 },
    { color: '#1AA7FF', size: 22 },
    { color: '#FFC20E', size: 26 },
    { color: '#22B455', size: 30 },
  ],
  edital: [
    { color: '#1AA7FF', size: 30 },
    { color: '#FFC20E', size: 30 },
    { color: '#22B455', size: 30 },
    { color: '#FFFFFF', size: 30 },
  ],
}

export const PlusMarks = ({ variant = 'section', className = '' }: { variant?: keyof typeof VARIANTS; className?: string }) => (
  <div aria-hidden className={`flex items-center ${variant === 'edital' ? 'gap-[10px]' : 'gap-[4px]'} ${className}`}>
    {VARIANTS[variant].map((mark, index) => (
      <PlusSign key={index} size={mark.size} color={mark.color} />
    ))}
  </div>
)
