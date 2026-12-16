import { Fragment } from 'react'
import Image from 'next/image'
import { HeaderDesktop } from './layout/Header'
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
} from './data'

// Largura útil do conteúdo: 1120px
const container = 'mx-auto max-w-[1168px] px-6'
const anchorOffset = 'scroll-mt-[99px]'

// Botão "Fazer minha pré-inscrição" centralizado, repetido entre as seções
const CtaButton = ({ className = '' }: { className?: string }) => (
  <div className={`flex justify-center ${className}`}>
    <PillButton href={LINKS.preInscricao} className="!h-[59px] px-[32px]">
      {CTA.desktop}
    </PillButton>
  </div>
)

export const DesktopView = () => (
  <div className="hidden w-full lg:block">
    <HeaderDesktop />

    {/* Hero */}
    <section className="w-full bg-[linear-gradient(90deg,#0B3068_0%,#1555BE_100%)]">
      <div className={`${container} flex items-center gap-[51px] pt-[96px] pb-[97px]`}>
        <div className="w-[480px] shrink-0 xl:w-[560px]">
          <HeroBadge />
          <HeroTitle className="mt-[34px] text-[48px] leading-[58px] xl:text-[56px] xl:leading-[68px]" />
          <p className="mt-[34px] text-[14px] font-semibold text-white">{HERO.info}</p>
          <div className="mt-[28px] flex gap-[16px]">
            {HERO.buttons.map((button) => (
              <PillButton key={button.label} href={button.href}>
                {button.label}
              </PillButton>
            ))}
          </div>
          <p className="mt-[30px] text-[20px] leading-[31px] text-[#E6EEFF]">{HERO.description}</p>
        </div>
        {/* Em telas largas a foto avança além do container, como no design (26px da borda) */}
        <PhotoSlot
          src={IMAGES.hero}
          alt="Jovens formados no Pulse Mais"
          className="aspect-[646/406] min-w-0 flex-1 mr-[min(0px,calc((1120px_-_100vw)/2_+_26px))]"
        />
      </div>
    </section>



    {/* O que você terá */}
    <section id={SECTION_IDS.sobre} className={`w-full bg-[#0B3B73] ${anchorOffset}`}>
      <div className={`${container} pt-[96px] pb-[96px]`}>
        <SectionHeader eyebrow={BENEFITS.eyebrow} title={BENEFITS.title} theme="dark" withPlus={false} />
        <p className="mt-[30px] text-[18px] leading-[25px] text-white">{BENEFITS.text}</p>
        <div className="mt-[40px] grid grid-cols-3 gap-x-[24px] gap-y-[40px]">
          {BENEFITS.items.map((item) => (
            <FeatureCard key={item.title} {...item} className="min-h-[168px]" />
          ))}
        </div>
        <p className="mt-[42px] text-[13px] font-semibold uppercase text-[#FFC20E]">{BENEFITS.dataEyebrow}</p>
        <div className="mt-[24px] grid grid-cols-6 gap-[24px]">
          {BENEFITS.data.map((item) => (
            <StatCard key={item.label} value={item.value} label={item.label} color={item.highlight ? 'yellow' : 'blue'} className="min-h-[129px]" />
          ))}
        </div>
      </div>
    </section>

    {/* Vídeo */}
    <section className="w-full bg-white">
      <div className={`${container} flex flex-col items-center pt-[96px] pb-[100px]`}>
        <h2 className="text-center text-[44px] font-bold leading-[54px] text-[#0B3B73]">{VIDEO.title.desktop}</h2>
        <VideoEmbed src={VIDEO.embedUrl} title={VIDEO.title.desktop} className="mt-[36px] max-w-[960px]" />
        <CtaButton className="mt-[32px]" />
      </div>
    </section>

    {/* Quem pode participar */}
    <section id={SECTION_IDS.quemPode} className={`w-full bg-white ${anchorOffset}`}>
      <div className={`${container} pt-[96px] pb-[100px]`}>
        <SectionHeader eyebrow={REQUIREMENTS.eyebrow} title={REQUIREMENTS.title} />
        <div className="mt-[40px] grid grid-cols-2 gap-x-[24px] gap-y-[16px]">
          {REQUIREMENTS.items.map((item) => (
            <RequirementItem key={item} text={item} className="min-h-[112px] py-[20px]" />
          ))}
        </div>
      </div>
    </section>

    {/* Como funciona */}
    <section id={SECTION_IDS.programa} className={`w-full bg-[#EAF6FF] ${anchorOffset}`}>
      <div className={`${container} pt-[100px] pb-[96px]`}>
        <SectionHeader eyebrow={FORMAT.eyebrow} title={FORMAT.title} />
        <div className="mt-[40px] grid grid-cols-3 gap-[24px]">
          {FORMAT.items.map((item) => (
            <FeatureCard key={item.title} {...item} size="lg" className="min-h-[300px]" />
          ))}
        </div>
      </div>
    </section>

    {/* Processo seletivo */}
    <section id={SECTION_IDS.cronograma} className={`w-full bg-[#FFF4CC] ${anchorOffset}`}>
      <div className={`${container} pt-[96px] pb-[100px]`}>
        <SectionHeader eyebrow={PROCESS.eyebrow} title={PROCESS.title} />
        <div className="mt-[46px] flex items-center justify-between">
          {PROCESS.steps.map((step, index) => (
            <Fragment key={step.number}>
              {index > 0 && <StepArrow />}
              <ProcessStep {...step} className="w-[238px] min-h-[275px]" />
            </Fragment>
          ))}
        </div>
        <CtaButton className="mt-[48px]" />
      </div>
    </section>

    {/* Cursos */}
    <section className="w-full bg-white">
      <div className={`${container} pt-[96px] pb-[100px]`}>
        <SectionHeader eyebrow={COURSES.eyebrow} title={COURSES.title} />
        <p className="mt-[42px] text-[18px] text-[#0B3B73]">{COURSES.text}</p>
        <div className="mt-[40px] grid grid-cols-3 gap-[24px]">
          {COURSES.items.map((course) => (
            <CourseCard key={course.title} {...course} className="min-h-[378px]" />
          ))}
        </div>
      </div>
    </section>

    {/* Encontros presenciais */}
    <section className="w-full bg-white">
      <div className={`${container} pt-[96px] pb-[100px]`}>
        <SectionHeader eyebrow={MEETINGS.eyebrow} title={MEETINGS.title} />
        <div className="mt-[40px] grid grid-cols-2 gap-x-[24px] gap-y-[16px]">
          {MEETINGS.items.map((item, index) => {
            // Quantidade ímpar: o último item fica centralizado
            const isLastOdd = index === MEETINGS.items.length - 1 && MEETINGS.items.length % 2 === 1
            return (
              <MeetingItem
                key={item.date}
                number={index + 1}
                {...item}
                className={`min-h-[112px] py-[16px] ${isLastOdd ? 'col-span-2 w-[calc(50%_-_12px)] justify-self-center' : ''}`}
              />
            )
          })}
        </div>
        <CtaButton className="mt-[48px]" />
      </div>
    </section>

    {/* Nosso impacto */}
    <section className="w-full bg-white">
      <div className={`${container} pt-[96px] pb-[96px]`}>
        <SectionHeader eyebrow={IMPACT.eyebrow} title={IMPACT.title} />
        <div className="mt-[40px] grid grid-cols-4 gap-[24px]">
          {IMPACT.items.map((item) => (
            <StatCard key={item.label} {...item} size="lg" className="min-h-[188px]" />
          ))}
        </div>
      </div>
    </section>

    {/* Edital + Investidores + FAQ */}
    <section id={SECTION_IDS.faq} className={`w-full bg-[#0B3B73] ${anchorOffset}`}>
      <div className={`${container} pt-[96px] pb-[96px]`}>
        <div className="flex flex-col items-center text-center">
          <PlusMarks variant="edital" />
          <h2 className="mt-[48px] text-[44px] font-bold leading-[54px] text-white">{EDITAL.title}</h2>
          <PillButton href={LINKS.edital} className="mt-[40px] !h-[61px]">
            {EDITAL.button}
          </PillButton>
        </div>
        {/* Nossos Investidores (cards de logo no padrão da LP do Pulsar) */}
        <div className="flex flex-col items-center">
          <h2 className="mt-[80px] text-center text-[44px] font-bold leading-[54px] text-white">{INVESTORS.title}</h2>
          <div className="mt-[50px] flex w-full flex-wrap justify-center gap-[40px]">
            {INVESTORS.items.map((investor) => (
              <div
                key={investor.name}
                className="relative flex h-[220px] w-[430px] items-center justify-center overflow-hidden rounded-[15px] bg-white p-[36px]"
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
        <h3 className="mt-[80px] text-[28px] font-bold text-white">{FAQ.title}</h3>
        <FaqList items={FAQ.items} className="mt-[14px]" />
        <div className="mt-[46px] flex flex-col items-center text-center">
          <p className="text-[18px] text-white">{FAQ.contactText}</p>
          <PillButton href={LINKS.faleConosco} className="mt-[12px] !h-[61px]">
            {FAQ.contactButton}
          </PillButton>
        </div>
      </div>
    </section>

    <Footer />
  </div>
)
