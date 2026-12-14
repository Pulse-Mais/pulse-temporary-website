import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Programa Pulse Mais 2027 | Pulse Mais',
  description:
    'Seu primeiro passo para uma carreira em tecnologia. Formação técnica e emocional, mentoria individual e uma rede de oportunidades com bolsas de estudo e vagas de emprego.',
}

export default function Ppm27Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
