import { AnchorLink } from '@/components/UI/AnchorLink'
import { PillButton } from '../ui/PillButton'
import { HEADER_CTA, LINKS, NAV_ITEMS, anchorId } from '../data'

const navLinkClass = 'font-semibold text-white hover:text-[#FFC400] transition-colors'

// Mobile: só os links do menu, em uma linha
export const HeaderMobile = () => (
  <>
    {/* Espaçador do header fixo */}
    <div className="h-[56px]" />
    <header className="fixed left-0 top-0 z-50 flex h-[56px] w-full items-center bg-[#0B2F66] px-[24px]">
      <nav className="flex w-full items-center justify-between">
        {NAV_ITEMS.map((item) => (
          <AnchorLink key={item.id} targetId={anchorId(item.id, true)} className={`text-[12px] ${navLinkClass}`}>
            {item.label}
          </AnchorLink>
        ))}
      </nav>
    </header>
  </>
)

// Desktop: links centralizados e botão à direita
export const HeaderDesktop = () => (
  <>
    <div className="h-[99px]" />
    <header className="fixed left-0 top-0 z-50 h-[99px] w-full bg-[#0B2F66]">
      <div className="mx-auto grid h-full max-w-[1168px] grid-cols-[1fr_auto_1fr] items-center px-6">
        <span />
        <nav className="flex items-center gap-[25px]">
          {NAV_ITEMS.map((item) => (
            <AnchorLink key={item.id} targetId={anchorId(item.id)} className={`text-[16px] ${navLinkClass}`}>
              {item.label}
            </AnchorLink>
          ))}
        </nav>
        <div className="flex justify-end">
          <PillButton href={LINKS.preInscricao} className="w-[192px]">
            {HEADER_CTA}
          </PillButton>
        </div>
      </div>
    </header>
  </>
)
