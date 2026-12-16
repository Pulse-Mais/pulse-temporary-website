import Image from 'next/image'
import { HeaderMobile } from './layout/Header'
import { Footer } from './layout/Footer'
import { SectionHeader } from './ui/SectionHeader'
import { PillButton } from './ui/PillButton'
import { StatCard } from './ui/StatCard'
import { FeatureCard } from './ui/FeatureCard'
import { RequirementItem } from './ui/RequirementItem'
import { ProcessStep, StepArrow } from './ui/ProcessStep'
import { CourseCard } from './ui/CourseCard'
import { MeetingItem } from './ui/MeetingItem'
import { VideoEmbed } from './ui/VideoEmbed'
import { FaqList } from './ui/FaqList'
import { PhotoSlot } from './ui/PhotoSlot'
import { PlusMarks } from './ui/PlusMarks'
import { HeroBadge, HeroTitle } from './ui/HeroTitle'
import {
  BENEFITS,
  COURSES,
  CTA,
  EDITAL,
  FAQ,
  FORMAT,
  HERO,
  IMAGES,
  IMPACT,
  INVESTORS,
  LINKS,
  MEETINGS,
  PROCESS,
  REQUIREMENTS,
  SECTION_IDS,
  VIDEO,
  anchorId,
} from './data'

// Até 1023px. Em tablets o conteúdo fica limitado a 640px.
const container = 'mx-auto w-full max-w-[640px] px-[24px]'
const anchorOffset = 'scroll-mt-[56px]'
const fullButton = '!h-[58px] !text-[16px]'

export const MobileView = () => (
  <div className="block w-full lg:hidden">
    <HeaderMobile />

    {/* Hero */}
    <section className="w-full bg-[linear-gradient(90deg,#0B2F67_0%,#1555BE_100%)]">
      <div className={`${container} pt-[64px] pb-[64px]`}>
        <HeroBadge />
        <HeroTitle className="mt-[28px] text-[36px] leading-[46px]" />
        <p className="mt-[30px] text-[14px] font-semibold leading-[20px] text-white">{HERO.info}</p>
        <div className="mt-[28px] flex flex-col gap-[14px]">
          {HERO.buttons.map((button) => (
            <PillButton key={button.label} href={button.href} size="md" fullWidth className={fullButton}>
              {button.label}
            </PillButton>
          ))}
        </div>
        <p className="mt-[24px] text-[16px] leading-[24px] text-[#E6EEFF]">{HERO.description}</p>
        <PhotoSlot src={IMAGES.hero} alt="Jovens formados no Pulse Mais" className="mt-[32px] aspect-[646/406]" />
      </div>
    </section>


    {/* O que você terá */}
    <section id={anchorId(SECTION_IDS.sobre, true)} className={`w-full bg-[#0B3B73] ${anchorOffset}`}>
      <div className={`${container} py-[64px]`}>
        <SectionHeader eyebrow={BENEFITS.eyebrow} title={BENEFITS.title} theme="dark" layout="mobile" withPlus={false} />
        <p className="mt-[34px] text-[16px] leading-[24px] text-white">{BENEFITS.text}</p>
        <div className="mt-[34px] grid grid-cols-1 gap-[16px] sm:grid-cols-2">
          {BENEFITS.items.map((item) => (
            <FeatureCard key={item.title} {...item} className="min-h-[168px]" />
          ))}
        </div>
        <p className="mt-[34px] text-[13px] font-semibold uppercase text-[#FFC20E]">{BENEFITS.dataEyebrow}</p>
        <div className="mt-[16px] grid grid-cols-2 gap-[17px]">
          {BENEFITS.data.map((item) => (
            <StatCard key={item.label} value={item.value} label={item.mobileLabel ?? item.label} color={item.highlight ? 'yellow' : 'blue'} className="min-h-[107px]" />
          ))}
        </div>
      </div>
    </section>

    {/* Vídeo */}
    <section className="w-full bg-white">
      <div className={`${container} pt-[64px] pb-[64px]`}>
        <h2 className="text-center text-[28px] font-bold leading-[36px] text-[#0B3B73]">{VIDEO.title.mobile}</h2>
        <VideoEmbed src={VIDEO.embedUrl} title={VIDEO.title.mobile} className="mt-[28px]" />
        <PillButton href={LINKS.preInscricao} fullWidth className={`mt-[24px] ${fullButton}`}>
          {CTA.mobile}
        </PillButton>
      </div>
    </section>

    {/* Quem pode participar */}
    <section id={anchorId(SECTION_IDS.quemPode, true)} className={`w-full bg-white ${anchorOffset}`}>
      <div className={`${container} pt-[64px] pb-[64px]`}>
        <SectionHeader eyebrow={REQUIREMENTS.eyebrow} title={REQUIREMENTS.title} layout="mobile" />
        <div className="mt-[32px] flex flex-col gap-[16px]">
          {REQUIREMENTS.items.map((item) => (
            <RequirementItem key={item} text={item} className="min-h-[100px] py-[20px]" />
          ))}
        </div>
      </div>
    </section>

    {/* Como funciona */}
    <section id={anchorId(SECTION_IDS.programa, true)} className={`w-full bg-[#EAF6FF] ${anchorOffset}`}>
      <div className={`${container} py-[64px]`}>
        <SectionHeader eyebrow={FORMAT.eyebrow} title={FORMAT.title} layout="mobile" />
        <div className="mt-[32px] flex flex-col gap-[16px]">
          {FORMAT.items.map((item) => (
            <FeatureCard key={item.title} {...item} size="lg" />
          ))}
        </div>
      </div>
    </section>

    {/* Processo seletivo */}
    <section id={anchorId(SECTION_IDS.cronograma, true)} className={`w-full bg-[#FFF4CC] ${anchorOffset}`}>
      <div className={`${container} py-[64px]`}>
        <SectionHeader eyebrow={PROCESS.eyebrow} title={PROCESS.title} layout="mobile" />
        <div className="mt-[32px] flex flex-col items-center gap-[24px]">
          {PROCESS.steps.map((step, index) => (
            <div key={step.number} className="contents">
              {index > 0 && <StepArrow direction="down" />}
              <ProcessStep {...step} layout="mobile" className="w-full" />
            </div>
          ))}
        </div>
        <PillButton href={LINKS.preInscricao} fullWidth className={`mt-[32px] ${fullButton}`}>
          {CTA.mobile}
        </PillButton>
      </div>
    </section>

    {/* Cursos */}
    <section className="w-full bg-white">
      <div className={`${container} pt-[64px] pb-[64px]`}>
        <SectionHeader eyebrow={COURSES.eyebrow} title={COURSES.title} layout="mobile" />
        <p className="mt-[32px] text-[16px] leading-[24px] text-[#0B3B73]">{COURSES.text}</p>
        <div className="mt-[34px] grid grid-cols-1 gap-[16px] sm:grid-cols-2">
          {COURSES.items.map((course) => (
            <CourseCard key={course.title} {...course} />
          ))}
        </div>
        <PillButton href={LINKS.preInscricao} fullWidth className={`mt-[32px] ${fullButton}`}>
          {CTA.mobile}
        </PillButton>
      </div>
    </section>

    {/* Encontros presenciais */}
    <section className="w-full bg-white">
      <div className={`${container} pt-[64px] pb-[64px]`}>
        <SectionHeader eyebrow={MEETINGS.eyebrow} title={MEETINGS.title} layout="mobile" />
        <div className="mt-[32px] flex flex-col gap-[16px]">
          {MEETINGS.items.map((item, index) => (
            <MeetingItem key={item.date} number={index + 1} {...item} className="min-h-[100px] py-[16px]" />
          ))}
        </div>
        <PillButton href={LINKS.preInscricao} fullWidth className={`mt-[32px] ${fullButton}`}>
          {CTA.mobile}
        </PillButton>
      </div>
    </section>

    {/* Nosso impacto */}
    <section className="w-full bg-white">
      <div className={`${container} pt-[64px] pb-[64px]`}>
        <SectionHeader eyebrow={IMPACT.eyebrow} title={IMPACT.title} layout="mobile" />
        <div className="mt-[32px] grid grid-cols-2 gap-[17px]">
          {IMPACT.items.map((item) => (
            <StatCard key={item.label} {...item} size="lg" className="min-h-[156px]" />
          ))}
        </div>
      </div>
    </section>

    {/* Edital + Investidores + FAQ */}
    <section id={anchorId(SECTION_IDS.faq, true)} className={`w-full bg-[#0B3B73] ${anchorOffset}`}>
      <div className={`${container} py-[64px]`}>
        <div className="flex flex-col items-center text-center">
          <PlusMarks variant="edital" />
          <h2 className="mt-[36px] text-[28px] font-bold leading-[40px] text-white">{EDITAL.title}</h2>
          <PillButton href={LINKS.edital} fullWidth className="mt-[34px] !h-[60px] !text-[16px]">
            {EDITAL.button}
          </PillButton>
        </div>
        {/* Nossos Investidores (cards de logo no padrão da LP do Pulsar) */}
        <div className="flex flex-col items-center">
          <h2 className="mt-[56px] text-center text-[28px] font-bold leading-[36px] text-white">{INVESTORS.title}</h2>
          <div className="mt-[32px] flex flex-wrap justify-center gap-[20px]">
            {INVESTORS.items.map((investor) => (
              <div
                key={investor.name}
                className="relative flex h-[110px] w-[180px] items-center justify-center overflow-hidden rounded-[10px] bg-white p-[16px]"
              >
                <div className="relative h-full w-full">
                  <Image
                    src={investor.logo}
                    alt={investor.name}
                    fill
                    className="object-contain"
                    style={{ transform: `scale(${investor.scale ?? 1})` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
        <h3 className="mt-[56px] text-[24px] font-bold text-white">{FAQ.title}</h3>
        <FaqList items={FAQ.items} className="mt-[14px]" />
        <div className="mt-[38px] flex flex-col items-center text-center">
          <p className="text-[16px] text-white">{FAQ.contactText}</p>
          <PillButton href={LINKS.faleConosco} fullWidth className="mt-[14px] !h-[60px] !text-[16px]">
            {FAQ.contactButton}
          </PillButton>
        </div>
      </div>
    </section>

    <Footer layout="mobile" />
  </div>
)
