import { MobileView } from './_components/MobileView'
import { DesktopView } from './_components/DesktopView'
import { PreInscricaoProvider } from './_components/ui/PreInscricaoModal'

export default function ProgramaPulseMais2027() {
  return (
    // O provider permite que qualquer botão de pré-inscrição abra o mesmo modal
    <PreInscricaoProvider>
      {/* Até 1023px */}
      <MobileView />
      {/* A partir de 1024px */}
      <DesktopView />
    </PreInscricaoProvider>
  )
}
