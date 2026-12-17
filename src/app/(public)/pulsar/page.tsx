"use client"
import {
  Image,
  CTAButton,
  AccordionItem,
  FooterMobile,
  FooterDesktop
} from '@/app/_local-components/index'
import { PlusGold } from './_components/PlusGold'
import { WhiteOval } from './_components/WhiteOval'
import { ImpactNote } from './_components/ImpactNote'
import { TicketOption } from './_components/TicketOption'
import { PrivacyNotice } from './_components/PrivacyNotice'
import { DataSharingTerm } from './_components/DataSharingTerm'
import { TicketsGridDesktop } from './_components/TicketsGridDesktop'
import { EventDateLine, EventSignature } from './_components/HeroEventInfo'
import { NightHighlights } from './_components/NightHighlights'
import { ImpactStats } from './_components/ImpactStats'
import { SponsorshipQuotas } from './_components/SponsorshipQuotas'
import { useState, FormEvent } from 'react'


// ==========================================
// Configuração das Empresas Patrocinadoras
// ==========================================
const sponsors = [
  { name: 'sponsor 1', logo: '/assents/logos/ClearIt.svg', scale: 1.6 },
  { name: 'sponsor 2', logo: '/assents/logos/clm.svg', scale: 1.3 },
  { name: 'sponsor 4', logo: '/assents/logos/matza.svg', scale: 1.8 },
  { name: 'sponsor 6', logo: '/assents/logos/StIt.svg', scale: 1.6 },
  { name: 'sponsor 7', logo: '/assents/logos/pub-logo.svg', scale: 1.5 },
  { name: 'sponsor 8', logo: '/assents/logos/logo-youse.svg', scale: 0.7 },
  { name: 'sponsor 9', logo: '/assents/logos/logo-amdocs.svg', scale: 0.7 }

]

const sponsors2 = [
  { name: 'MZ Arena', logo: '/assents/logos/logo-mz.svg' , scale: 0.6},
  { name: 'MatchIT', logo: '/assents/logos/Match_IT.png'},
  { name: 'By Lou Catering', logo: '/assents/logos/logo-bylou.svg'},
  { name: 'Adega Alentejana', logo: '/assents/logos/adega-logo.svg', scale: 1.8, scaleDesktop: 1.9 },
  { name: 'Elias Lima', logo: '/assents/logos/logo-elias-lima.png'}
  // { name: 'sponsor 5', logo: '/assents/logos/logo-tidesalto.svg'},
  // { name: 'sponsor 6', logo: '/assents/logos/logo-mcio-brasil.png'}

]

// ==========================================
// Configuração do WhatsApp Dinâmico
// ==========================================

const WHATSAPP_NUMBER = '5511917645950'

const getWaLink = (message: string) => {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

// Âncora da seção "Quero participar do evento"

const TICKETS_SECTION_ANCHOR = '#quero-participar-mobile'
const TICKETS_ANCHOR_DESKTOP = '#quero-participar-desktop'


const experiences = [
  {
    title: 'Conexões',
    text: (
      <>
        Networking guiado entre<br />
        executivos CLevel, mentores<br />
        e jovens talentos.
      </>
    ),
    width: 'w-[225px]',
  },
  { title: 'Talk', text: 'Daniel Dias, 14 ouros paralímpicos, sobre superação e as oportunidades que mudam trajetórias.', width: 'w-[270px]' },
  { title: 'Histórias', text: 'Depoimentos e cases reais de transformação e empregabilidade.', width: 'w-[270px]' },
  {
    title: 'Liderança',
    text: 'Fortalece sua liderança, pratica o give back e contribui para aproximar sua marca do ecossistema de impacto.',
    width: 'w-[260px]',
  },
]

// ==========================================
// Configuração dos Ingressos com Links Específicos
// ==========================================
const tickets = [
  {
    name: 'individual',
    mobileTitle: 'Individual',
    desktopTitle: 'Individual',
    description: 'Convite válido para uma pessoa e é intransferível.',
    price: 'R$ 1.000,00',
    ctaText: 'Garantir meu ingresso',
    href: getWaLink('Olá, gostaria de comprar o meu ingresso individual no valor de R$1000 para o Pulsar'),
  },
  {
    name: 'duplo',
    mobileTitle: 'Duplo',
    desktopTitle: 'Duplo',
    subtitle: '2 pessoas',
    description: 'Ingresso casal (2 pessoas)',
    ctaText: 'Garantir meu ingresso',
    price: 'R$ 1.900,00',
    href: getWaLink('Olá, gostaria de comprar dois ingressos no valor de R$1900 para o Pulsar'),
  },
  {
    name: 'grupo',
    mobileTitle: 'Grupo',
    desktopTitle: 'Grupo',
    subtitle: '4 pessoas',
    description: 'Ingresso grupo (4 pessoas)',
    ctaText: 'Garantir meu ingresso',
    price: 'R$ 3.600,00',
    href: getWaLink('Olá, gostaria de comprar 4 ingressos para o Pulsar'),
  },  {
    name: 'mentor',
    mobileTitle: (
      <>
        Mentor <span className="font-normal">| Pulse Mais</span>
      </>
    ),
    desktopTitle: 'Mentor',
    subtitle: 'Pulse Mais',
    description: 'Ingresso exclusivo para mentor(a) Pulse Mais',
    ctaText: 'Garantir meu ingresso',
    price: 'R$ 900,00',
    href: getWaLink('Olá, gostaria de comprar o meu ingresso de mentor no valor de R$900 para o Pulsar'),
  },
  {
    name: 'doador',
    mobileTitle: (
      <>
        Doador <span className="font-normal">| Pulse Mais</span>
      </>
    ),
    desktopTitle: 'Doador',
    subtitle: 'Pulse Mais',
    description: 'Ingresso exclusivo para doador(a) Pulse Mais',
    ctaText: 'Garantir meu ingresso',
    price: 'R$ 800,00',
    href: getWaLink('Olá, gostaria de comprar o meu ingresso de doador no valor de R$800 para o Pulsar'),
  }
]



const eventPhotos = [
  '/assents/backgrounds/evento-pulsar-d2.png',
  '/assents/backgrounds/evento-pulsar-d3.png',
  '/assents/backgrounds/evento-pulsar-d4.png',
  '/assents/backgrounds/evento-pulsar-d5.png',
]

const URL_APPS_SCRIPT = 'https://script.google.com/macros/s/AKfycbwX3dL01BI5yyaHvcWKYcP2C8N3NEBxK1XtwzvLLitq8-wTBrjK2i34g40Ews1GQjNZww/exec'

export default function Pulsar() {
   // =========================================================
  // 1. ESTADOS DO MODAL E FORMULÁRIO
  // =========================================================
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [currentWaLink, setCurrentWaLink] = useState('')
  const [currentTicket, setCurrentTicket] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [consentErrors, setConsentErrors] = useState({ imagem: false, comunicacoes: false })
  const [openTerm, setOpenTerm] = useState<'privacidade' | 'compartilhamento' | null>(null)

  // Abre o modal e guarda qual link do WhatsApp foi clicado
  const handleOpenModal = (link: string, ticketName: string) => {
  setCurrentWaLink(link)
  setCurrentTicket(ticketName)
  setConsentErrors({ imagem: false, comunicacoes: false })
  setOpenTerm(null)
  setIsModalOpen(true)
}

  const closeModal = () => {
    setIsModalOpen(false)
    setOpenTerm(null)
  }

  // Valida, envia os dados para a planilha e redireciona para o WhatsApp
const handleSubmitForm = async (e: FormEvent<HTMLFormElement>) => {
  e.preventDefault()
  if (isSubmitting) return

  const form = new FormData(e.currentTarget)

  setIsSubmitting(true)

  const data = new URLSearchParams()
  form.forEach((value, key) => {
    data.append(key, value.toString().trim())
  })

  // Checkbox marcado = Sim, desmarcado = Não (do jeito que está escrito em cada cabeçalho da planilha)
  data.set('consentimento_comunicacoes', form.get('consentimento_comunicacoes') ? 'Sim' : 'Não')
  data.set('opor_imagem', form.get('opor_imagem') ? 'Sim' : 'Não')
  data.set('opor_patrocinadores', form.get('opor_patrocinadores') ? 'Sim' : 'Não')

  data.append('ingresso', currentTicket)

  // Dispara o envio com keepalive: continua mesmo se a página for trocada
  const envio = fetch(URL_APPS_SCRIPT, {
    method: 'POST',
    mode: 'no-cors',
    body: data,
    keepalive: true,
  }).catch((err) => console.error('Erro ao enviar para a planilha:', err))

  // Espera o Apps Script terminar por até 3s e redireciona
  await Promise.race([envio, new Promise((resolve) => setTimeout(resolve, 3000))])

  setIsSubmitting(false)
  setIsModalOpen(false)
  window.location.href = currentWaLink
}

  return (
    <>
      {/* ========================================================
          VERSÃO MOBILE (md:hidden)
      ========================================================= */}
      <main className="md:hidden w-full overflow-x-hidden bg-[#003870]">
      
        {/* Sessão 1 - Hero */}
        <section className="relative w-full h-[640px] flex flex-col items-center">
          <div aria-hidden className="absolute inset-x-0 top-0 h-[500px] overflow-hidden">
            <Image
              src="/assents/backgrounds/evento-pulsar-m1.png"
              alt=""
              fill
              priority
              className="object-cover object-top opacity-20 grayscale scale-125 origin-[27%_70%]"
            />
            <div className="absolute inset-x-0 bottom-0 h-[130px] bg-gradient-to-b from-transparent to-[#003870]" />
          </div>

          <h1 className="relative mt-[159px]">
            <span className="sr-only">Pulsar - Edição 2027</span>
            <Image
              src="/assents/brand/pulsar-logo.svg"
              alt=""
              width={280}
              height={173}
              priority
              className="w-[280px] h-[173px]"
            />
          </h1>
          <p className="relative mt-[35px] text-center text-[18px] leading-[20px] text-white">
            Que oportunidade alguém abriu  <br />
            para você no início da sua carreira?<br />

          </p>
          <EventDateLine layout="mobile" className="mt-[16px]" />
          <CTAButton variant="gold" href={TICKETS_SECTION_ANCHOR} className="relative mt-[40px]">
            Quero estar no Pulsar
          </CTAButton>
          <EventSignature layout="mobile" className="mt-[16px]" />

          <PlusGold size={103} className="top-[10px] right-[55px]" />
          <PlusGold size={60} className="top-[82px] right-[4px]" />
          <PlusGold size={100} className="top-[411px] -left-[26px]" />
          <PlusGold size={59} className="top-[521px] -right-[4px]" />
        </section>

        {/* Sessão 2 - Sobre o evento */}
        <WhiteOval radiusTop={222.5} radiusBottom={222.5}>
          <div className="relative flex flex-col items-center pt-[67px] pb-[68px] text-center text-[15px] leading-[17px] tracking-[0.04em] text-[#6B6D6E]">
            <p className="w-[250px]">
              No Pulsar, diferentes trajetórias se encontram à mesma mesa<br />
              jovens talentos, mentores, líderes e empresas que estão construindo,<br />
              abrindo caminhos e transformando o mercado de trabalho.<br />
              
            </p>
            <p className="w-[250px] mt-[23px]">
              Entre conversas, experiências e novas conexões, surgem<br />
              oportunidades que podem ampliarm<br />
              horizontes e transformar trajetórias.<br />
              
            </p>
            <p className="w-[250px] mt-[23px]">
              Mais do que um jantar, o Pulsar é um encontro com propósito,<br />
              uma celebração das pessoas e das possibilidades que <br />
              nascem quando talentos e oportunidades se encontram.
            </p>
            <p className="w-[250px] mt-[23px]">
              Faça parte dessa mesa.
            </p>
            <CTAButton variant="gold-outline" href={TICKETS_SECTION_ANCHOR} className="mt-[35px]">
              Quero viver essa experiência
            </CTAButton>
          </div>
        </WhiteOval>

        {/* Sessão 3 - Experiências */}
        <section className="relative flex flex-col items-center pt-[15px] pb-[47px]">
          <Image
            src="/assents/backgrounds/evento-pulsar-m1.png"
            alt="Convidados em networking durante o Pulsar"
            width={310}
            height={207}
            className="relative w-[310px] h-[207px] rounded-[22px] object-cover"
          />

          <div className="relative mt-[45px] flex flex-col items-center gap-[20px]">
            {experiences.map((item) => (
              <AccordionItem
                key={item.title}
                variant="gold"
                defaultOpen={item.title === 'Conexões'}
                closedTextSize="text-[21px]"
                title={<span className="uppercase font-extrabold">{item.title}</span>}
              >
                <p
                  className={`${item.width} mx-auto pt-[21px] pb-[9px] text-center text-[14px] font-light leading-[21px] tracking-[0.05em] text-white`}
                >
                  {item.text}
                </p>
              </AccordionItem>
            ))}
          </div>

          <CTAButton variant="gold" href={TICKETS_SECTION_ANCHOR} className="relative mt-[33px]">
            Escolher meu ingresso
          </CTAButton>

          {/* ✨ NOVO: Programação da noite (Mobile) */}
          <div className="relative mt-[48px] w-[calc(100%-32px)] max-w-[330px] min-h-[330px] mx-auto border-[5px] border-[#FDE08B] rounded-[24px] px-[20px] py-[32px] z-10 bg-[#003870] flex flex-col justify-center">
            <h3 className="text-center text-[26px] font-bold leading-[28px] text-white mb-[24px]">
              Programação da<br />noite
            </h3>
            <ul className="flex flex-col gap-[16px] text-white text-[15px] leading-[22px]">
              <li>18h30 | Welcome drink, coquetel e networking guiado</li>
              <li>20h00 | Abertura, talk com Daniel Dias e histórias dos jovens</li>
              <li>21h00 | Compromisso Pulsar, mobilização e networking</li>
              <li>22h30 | Encerramento ao som do sax</li>
            </ul>
          </div>

          <PlusGold size={110} className="top-[361px] -right-[42px]" />
          <PlusGold size={98} className="top-[585px] -left-[24px]" />
        </section>

        {/* Sessão 3.1 - Destaques da noite (mobile) */}
        <WhiteOval radiusTop={160} radiusBottom={160} className="mb-[40px]">
          <div className="relative px-[16px] pt-[70px] pb-[70px]">
            <NightHighlights layout="mobile" />
          </div>
        </WhiteOval>

        {/* Sessão 4 - Data e local */}
        <WhiteOval radiusTop={160} radiusBottom={175}>
          <div className="relative flex flex-col items-center pt-[66px] pb-[55px]">
            <ul className="flex items-start justify-center gap-[34px] text-center text-[14px] font-semibold leading-[17px] tracking-[0.05em] text-[#003870]">
              <li className="flex flex-col items-center">
                <Image
                  src="/assents/backgrounds/calendar-gold.svg"
                  alt=""
                  width={67}
                  height={63}
                  className="w-[67px] h-[63px]"
                />
                <p className="mt-[8px]">
                  01.03.2027<br />
                  18h30 às 22h30
                </p>
              </li>
              <li className="flex flex-col items-center">
                <Image
                  src="/assents/backgrounds/location-gold.svg"
                  alt=""
                  width={56}
                  height={63}
                  className="w-[56px] h-[63px]"
                />
                <p className="mt-[8px]">
                  MZ Arena <br />
                  Alameda Vicente <br />
                  Pinzon, 51 - Vila Olímpia
                </p>
              </li>
            </ul>

            <p className="mt-[20px] px-[24px] text-center text-[14px] font-semibold leading-[18px] tracking-[0.05em] text-[#003870]">
              Coquetel e bebidas inclusos<br />
              durante toda a noite.
            </p>

          <iframe
            className="mt-[34px] aspect-video w-[290px] rounded-[20px]"
            src="https://www.youtube.com/embed/07HI0T6HqpQ"
            title="Vídeo do local do evento"
            loading="lazy"
            allow="encrypted-media; picture-in-picture"
            allowFullScreen
            />

            <ImpactNote className="mt-[34px] text-[#6B6D6E]" textSizeClassName="text-[14px] leading-[18px]" />

            <Image
              src="/assents/backgrounds/evento-pulsar-m2.jpg"
              alt="Jantar do Pulsar com convidados à mesa"
              width={290}
              height={210}
              className="mt-[30px] w-[290px] h-[210px] rounded-[25px] object-cover"
            />

            <CTAButton variant="gold" href={TICKETS_SECTION_ANCHOR} className="mt-[47px]">
              Garantir meu ingresso
            </CTAButton>
          </div>

          <PlusGold size={118} className="top-[231px] -right-[43px]" />
          <PlusGold size={110} className="top-[542px] -left-[16px]" />
        </WhiteOval>

        {/* Sessão 5 - Ingressos */}
        <section id="quero-participar-mobile" className="relative flex flex-col items-center pt-[58px] pb-[84px]">
          <h2 className="text-center text-[31px] font-bold leading-[35px] text-white">
            Quero participar<br />
            do evento
          </h2>

          <div className="mt-[30px] flex flex-col items-center gap-[8px]">
            {tickets.map((ticket) => (
              <AccordionItem
                key={ticket.name}
                variant="gold"
                overlapContent
                defaultOpen={ticket.name === 'individual'}
                title={ticket.mobileTitle}
              >
                {/* Passamos o onClick para abrir o modal com o link específico do ingresso */}
                <TicketOption 
                  description={ticket.description} 
                  price={ticket.price} 
                  href={ticket.href}
                  onClick={() => {
                    handleOpenModal(ticket.href, ticket.name);
                  }}
                  ctaText={ticket.ctaText} 
                />
              </AccordionItem>
            ))}
          </div>

          <ImpactNote className="mt-[30px] text-white" textSizeClassName="text-[12px] leading-[16px]" />

          <div className="relative mt-[29px] flex w-full justify-center">
            {/* O botão geral também abre o modal (usando o link do ingresso individual como padrão) */}
            <CTAButton 
              variant="gold" 
              href={TICKETS_SECTION_ANCHOR}
              onClick={() => {
                handleOpenModal(tickets[0].href, tickets[0].name);
              }}
            >
              Garantir meu ingresso
            </CTAButton>
            <PlusGold size={66} className="top-[27px] -right-[12px]" />
          </div>
        </section>

        {/* Sessão 5.1 - Impacto histórico (mobile) */}
        <ImpactStats layout="mobile" className="pb-[84px] px-4" />

        {/* Sessão 6 - Depoimentos */}
        <section className="relative flex flex-col items-center mt-[5px] pb-[89px]">
          <h2 className="text-center text-[31px] font-bold leading-[35px] text-white">
            Quem participou<br />
            recomenda
          </h2>

          <div className="mt-[44px] flex flex-col items-center gap-[18px]">
            {/* DEPOIMENTO 1 */}
            <div className="w-[270px] min-h-[215px] border-[2px] border-[#FDE08B] rounded-[20px] p-[20px] flex flex-col justify-between bg-[#003870]">
              <p className="text-[11px] font-normal leading-[16px] text-white">
                “A Pulse Mais foi meu ponto de virada quando eu não sabia para onde ir. Conectar com histórias semelhantes me fez ver que eu não estava desamparado, e a mentoria foi o suporte essencial para me manter firme. Definir essa vivência em uma única palavra é falar de esperança: a certeza renovada no potencial dos jovens.”
              </p>
              <div className="mt-[15px] flex items-center gap-[12px]">
                {/* Imagem com wrapper para ficar perfeitamente redonda */}
                <div className="relative w-[50px] h-[50px] rounded-full overflow-hidden shrink-0">
                  <Image src="/assents/images/foto-luiz.jpeg" alt="Luiz Felipe" fill className="object-cover" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[12px] font-bold text-white">Luiz Felipe Gonçalves</span>
                  <span className="text-[10px] font-light text-white leading-[12px] mt-1">Aluno formado pela<br />Pulse Mais</span>
                </div>
              </div>
            </div>

            {/* DEPOIMENTO 2 */}
            <div className="w-[270px] min-h-[215px] border-[2px] border-[#FDE08B] rounded-[20px] p-[20px] flex flex-col justify-between bg-[#003870]">
              <p className="text-[11px] font-normal leading-[16px] text-white">
                “O que mais me marcou foi a energia das conexões no ambiente. Foi incrível reencontrar amigos da comunidade de tecnologia e, ao mesmo tempo, conhecer muita gente nova e engajada.”
              </p>
              <div className="mt-[15px] flex items-center gap-[12px]">
                {/* Imagem com wrapper para ficar perfeitamente redonda */}
                <div className="relative w-[50px] h-[50px] rounded-full overflow-hidden shrink-0">
                  <Image src="/assents/images/foto-domingos.jpeg" alt="Domingos Bruno" fill className="object-cover" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[12px] font-bold text-white">Domingos Bruno</span>
                  <span className="text-[10px] font-light text-white leading-[12px] mt-1">Mentor formado pela<br />Pulse Mais</span>
                </div>
              </div>
            </div>

            {/* DEPOIMENTO 3 */}
            <div className="w-[270px] min-h-[215px] border-[2px] border-[#FDE08B] rounded-[20px] p-[20px] flex flex-col justify-between bg-[#003870]">
              <p className="text-[11px] font-normal leading-[16px] text-white">
                “O que mais me marcou foram as histórias compartilhadas ao longo do evento. Para mim, o Pulsar não é apenas um evento qualquer, mas sim um espaço para mostrar o real impacto que a Pulse Mais vem causando nas vidas de jovens ao longo dos anos, inclusive na minha história.”
              </p>
              <div className="mt-[15px] flex items-center gap-[12px]">
                {/* Imagem com wrapper para ficar perfeitamente redonda */}
                <div className="relative w-[50px] h-[50px] rounded-full overflow-hidden shrink-0">
                  <Image src="/assents/images/foto-eyshilla.jpeg" alt="Eyshilla Lima" fill className="object-cover" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[12px] font-bold text-white">Eyshilla Lima</span>
                  <span className="text-[10px] font-light text-white leading-[12px] mt-1">Aluna formada pela<br />Pulse Mais</span>
                </div>
              </div>
            </div>

              {/* DEPOIMENTO 4 */}
            <div className="w-[270px] min-h-[215px] border-[2px] border-[#FDE08B] rounded-[20px] p-[20px] flex flex-col justify-between bg-[#003870]">
              <p className="text-[11px] font-normal leading-[16px] text-white">
                “Transformação é algo intrínseco ao DNA da CLM. Apoiar a Pulse Mais é uma forma de ampliar esse impacto. Por isso, para nós, esse patrocínio faz muito sentido. Ele conecta propósito, oportunidade e desenvolvimento profissional de uma forma muito concreta.”
              </p>
              <div className="mt-[15px] flex items-center gap-[12px]">
                {/* Imagem com wrapper para ficar perfeitamente redonda */}
                <div className="relative w-[50px] h-[50px] rounded-full overflow-hidden shrink-0">
                  <Image src="/assents/images/foto-fernando.png" alt="Fernando Camargo" fill className="object-cover" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[12px] font-bold text-white">Fernando Camargo</span>
                  <span className="text-[10px] font-light text-white leading-[12px] mt-1">CMO CLM investidora do <br />Pulsar 2025</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Sessão 6.1 - Patrocínio empresarial (mobile) */}
        <SponsorshipQuotas layout="mobile" className="pb-[89px] px-4" />

        {/* Sessao 7.1 - Parceiras do Pulsar mobile */}
        <section className="w-full flex flex-col items-center mt-[5px] pb-[89px] px-4">
          <h2 className="text-[31px] font-bold text-white text-center leading-tight">
            Parceiras <br /> do Pulsar 
          </h2>

          <div className="flex flex-wrap justify-center gap-[20px] mt-[40px] max-w-[350px]">
            {sponsors2.map((sponsor2, index) => (
              <div 
                key={index} 
                className="w-[180px] h-[110px] bg-white rounded-[10px] flex items-center justify-center relative overflow-hidden p-[10px]"
              >
                <div className="relative w-full h-full">
                  <Image 
                    src={sponsor2.logo} 
                    alt={sponsor2.name} 
                    fill 
                    className="object-contain"
                    style={{ transform: `scale(${sponsor2.scale ?? 1})` }} 
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Sessão 7.2 - Empresas Patrocinadoras mobile */}
        <section className="w-full flex flex-col items-center mt-[5px] pb-[89px] px-4">
          <h2 className="text-[31px] font-bold text-white text-center leading-tight">
            Empresas Patrocinadoras <br /> da Pulse Mais
          </h2>

          <div className="flex flex-wrap justify-center gap-[20px] mt-[40px] max-w-[350px]">
            {sponsors.map((sponsor, index) => (
              <div
                key={index}
                className="w-[180px] h-[110px] bg-white rounded-[10px] flex items-center justify-center relative overflow-hidden p-[10px]"
              >
                <div className="relative w-full h-full">
                  <Image
                    src={sponsor.logo}
                    alt={sponsor.name}
                    fill
                    className="object-contain"
                    style={{ transform: `scale(${sponsor.scale ?? 1.5})` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

  
        {/* Sessão 8 - Footer */}
        <FooterMobile variant="blue" />
      </main>

      {/* ========================================================
          VERSÃO DESKTOP (hidden md:block)
      ========================================================= */}
      <main className="hidden md:block w-full overflow-hidden bg-[#003870]">      

        <section className="relative w-full flex flex-col items-center pt-[100px] pb-[80px] px-6">
          <div aria-hidden className="absolute inset-0 overflow-hidden">
            <Image
              src="/assents/backgrounds/evento-pulsar-m1.png"
              alt=""
              fill
              priority
              className="object-cover opacity-10 grayscale"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#003870] z-10"></div>
          </div>

          <h1 className="relative w-[700px] max-w-full h-[280px] z-20">
            <span className="sr-only">Pulsar - Edição 2027</span>
            <Image src="/assents/brand/pulsar-logo.svg" alt="" fill priority className="object-contain" />
          </h1>
          
          <p className="relative z-20 text-center text-[24px] leading-[34px] text-white mt-8">
            Que oportunidade alguém abriu <br />
            para você no início da sua carreira?<br />
          </p>
          <EventDateLine layout="desktop" className="mt-[20px]" />

          <CTAButton variant="gold-lg" href={TICKETS_ANCHOR_DESKTOP} className="relative z-20 mt-[50px]">
            Quero estar no Pulsar
          </CTAButton>
          <EventSignature layout="desktop" className="mt-[20px]" />

          <PlusGold size={150} className="top-[60px] right-[10%] opacity-80 z-20" />
          <PlusGold size={100} className="top-[250px] right-[40px] opacity-60 z-20" />
          <PlusGold size={120} className="bottom-[40px] left-[10%] opacity-80 z-20" />
        </section>

        <section className="relative w-full max-w-[1440px] mx-auto px-6 py-[80px]">
          <div className="flex flex-row justify-center items-start gap-[80px]">
            <Image
              src="/assents/backgrounds/evento-pulsar-d1.png"
              alt="Convidados em networking"
              width={441}
              height={580}
              className="w-[441px] h-[580px] rounded-[24px] object-cover shadow-2xl"
            />
            <div className="flex flex-col w-[590px]">
              <p className="text-[20px] font-normal leading-[34px] text-white">
                No Pulsar, diferentes trajetórias se encontram à mesma mesa: jovens talentos, mentores, líderes e empresas que estão construindo, abrindo caminhos e transformando o mercado de trabalho.
              </p>
              <p className="mt-10 text-[20px] font-normal leading-[34px] text-white">
               Entre conversas, experiências e novas conexões, surgem oportunidades que podem ampliar horizontes e transformar trajetórias.
              </p>
              <p className="mt-10 text-[20px] font-normal leading-[34px] text-white">
               Mais do que um jantar, o Pulsar é um encontro com propósito, uma celebração das pessoas e das possibilidades que nascem quando talentos e oportunidades se encontram.
              </p>
              <p className="mt-10 text-[20px] font-normal leading-[34px] text-white">
                Faça parte dessa mesa.
              </p>
              
              <div className="mt-[80px]">
               
                <CTAButton variant="gold-lg" href={TICKETS_ANCHOR_DESKTOP}>
                  Quero viver essa experiência
                </CTAButton>
              </div>
            </div>
          </div>
        </section>

        {/* sessao 3  */}
        <section className="relative w-full max-w-[1440px] mx-auto px-6 pb-[100px]">
          <div className="flex flex-row flex-wrap justify-center gap-[30px]">
            {experiences.map((item) => (
              <div
                key={item.title}
                className="w-[280px] h-[300px] p-[3px] rounded-[24px] bg-gradient-to-br from-[#FDE08B] via-[#D4AF37] to-[#B38D1E]"
              >
                <div className="w-full h-full rounded-[21px] bg-[#003870] flex flex-col items-center justify-center text-center px-6">
                  <h3 className="text-[28px] font-bold uppercase text-white tracking-wide">{item.title}</h3>
                  <p className="mt-[16px] text-[18px] leading-[24px] text-white/80">{item.text}</p>
                </div>
              </div>
            ))}
          </div>

            {/* ✨ NOVO: Programação da noite (Desktop) - Ajustado */}
         <div className="relative mt-[40px] w-full max-w-[960px] mx-auto p-[3px] rounded-[24px] bg-gradient-to-br from-[#FDE08B] via-[#D4AF37] to-[#B38D1E] z-10">
            <div className="w-full h-full min-h-[344px] rounded-[21px] bg-[#003870] flex flex-col items-center justify-center px-[60px] py-[50px]">
              <h3 className="text-[48px] font-bold leading-[1.2] text-white mb-[35px] text-center">
                PROGRAMAÇÃO DA NOITE 
              </h3>
              <ul className="flex flex-col gap-[16px] text-white text-[24px] font-normal leading-[1.5] w-fit mx-auto text-left">
                <li>18h30 | Welcome drink, coquetel e networking guiado</li>
                <li>20h00 | Abertura, talk com Daniel Dias e histórias dos jovens</li>
                <li>21h00 | Compromisso Pulsar, mobilização e networking</li>
                <li>22h30 | Encerramento ao som do sax</li>
              </ul>
            </div>
          </div>

        </section>

        {/* Sessão 3.1 - Destaques da noite (desktop) */}
        <section className="relative w-full bg-white px-6 py-[100px] mb-[100px]">
          <NightHighlights layout="desktop" />
        </section>

        <section className="relative w-full">
          <div className="absolute inset-0 top-[250px] bg-white z-0"></div>

          <div className="relative z-10 flex flex-row justify-center gap-[20px] max-w-[1440px] mx-auto px-6">
            {eventPhotos.map((src) => (
              <Image key={src} src={src} alt="Momento do Pulsar" width={280} height={500} className="w-[280px] h-[500px] object-cover rounded-[24px] shadow-2xl" />
            ))}
          </div>

          <div className="relative z-10 flex flex-col items-center pt-[80px] pb-[80px] px-6">
            <div className="flex flex-row items-center justify-center">
              <div className="flex items-center">
                <Image src="/assents/backgrounds/calendar-gold.svg" alt="" width={40} height={40} />
                <p className="ml-[15px] text-[20px] font-bold leading-[26px] text-[#003870]">
                  01 de março de 2027<br />18h30 às 22h30
                </p>
              </div>

              <div className="w-px h-[60px] bg-[#003870]/30 mx-[80px]" />

              <div className="flex items-center">
                <Image src="/assents/backgrounds/location-gold.svg" alt="" width={35} height={40} />
                <p className="ml-[18px] text-[20px] font-bold leading-[26px] text-[#003870]">
                  MZ Arena<br /> Alameda Vicente Pinzon, 51 <br /> Vila Olímpia
                </p>
              </div>
            </div>

            <p className="mt-[30px] text-center text-[20px] font-semibold leading-[26px] text-[#003870]">
              Coquetel e bebidas inclusos durante toda a noite.
            </p>

            {/* Vídeo do local do evento */}
            <div className="mt-[50px] w-full max-w-[800px] aspect-video overflow-hidden rounded-[24px] shadow-2xl">
              <iframe
                className="h-full w-full"
                src="https://www.youtube.com/embed/07HI0T6HqpQ?si=NbYbn5WrX90hv6tA"
                title="Vídeo do local do evento"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>

            <ImpactNote className="mt-[50px] max-w-[800px] text-[#003870] text-center" textSizeClassName="text-[18px] leading-[26px] font-medium" />

            {/* href atualizado para a âncora do desktop */}
            <CTAButton variant="gold-lg" href={TICKETS_ANCHOR_DESKTOP} className="mt-[40px]">
              Escolher meu ingresso
            </CTAButton>
          </div>
        </section>

        {/* ✨ AJUSTE: ID Exclusivo para Desktop para evitar o bug do clique */}
        <section id="quero-participar-desktop" className="relative w-full max-w-[1440px] mx-auto px-6 pt-[80px] pb-[90px]">
          <h2 className="text-center text-[48px] font-extrabold text-white">Quero participar do evento</h2>

          <TicketsGridDesktop
            className="mt-[60px]"
            pinned="individual"
            onTicketClick={(href, name) => handleOpenModal(href, name)}
            tickets={tickets.map((t) => ({
              name: t.name,
              title: t.desktopTitle,
              subtitle: t.subtitle,
              description: t.description,
              price: t.price,
              href: t.href,
              ctaText: t.ctaText,
            }))}
          />

          <ImpactNote className="mt-[80px] max-w-[800px] mx-auto text-white text-center" textSizeClassName="text-[18px] leading-[26px] font-medium" />

          <div className="flex justify-center mt-[50px]">
      
            <CTAButton variant="gold-lg" href={TICKETS_ANCHOR_DESKTOP} onClick={() => handleOpenModal(tickets[0].href, 'Não escolheu (botão geral)')}>
              Garantir meu ingresso
            </CTAButton>
          </div>
        </section>

        {/* Sessão 5.1 - Impacto histórico (Desktop) */}
        <ImpactStats layout="desktop" className="px-6 pt-[40px] pb-[100px]" />

        {/* Sessão 6 - Depoimentos (Desktop) */}
        <section className="relative w-full max-w-[1440px] mx-auto px-6 pt-[60px] pb-[100px]">
          <h2 className="text-center text-[48px] font-extrabold text-white mb-[80px]">
            Quem participou recomenda
          </h2>

          {/* Container dos Cards com gap de 44px */}
          <div className="flex flex-row flex-wrap justify-center gap-[44px]">
            
            {/* DEPOIMENTO 1 */}
            <div className="w-[414px] h-[536px] p-[5px] rounded-[30px] bg-gradient-to-br from-[#FDE08B] via-[#D4AF37] to-[#B38D1E]">
              {/* flex-col com h-full garante que o card use todo o espaço */}
              <div className="w-full h-full rounded-[25px] bg-[#003870] flex flex-col px-[40px] pt-[50px] pb-[40px]">
                {/* ✨ AJUSTE: flex-1 empurra a foto lá para baixo; texto reduzido para 14px */}
                <div className="flex-1">
                  <p className="text-[14px] font-normal leading-[1.6] text-white text-left">
                    “A Pulse Mais foi meu ponto de virada quando eu não sabia para onde ir. Conectar com histórias semelhantes me fez ver que eu não estava desamparado, e a mentoria foi o suporte essencial para me manter firme. Definir essa vivência em uma única palavra é falar de esperança: a certeza renovada no potencial dos jovens.”
                  </p>
                </div>
                {/* shrink-0 garante que este bloco de baixo nunca seja esmagado */}
                <div className="flex flex-col items-center shrink-0">
                  <div className="relative w-[120px] h-[120px] rounded-full overflow-hidden shrink-0 mb-[16px]">
                    <Image src="/assents/images/foto-luiz.jpeg" alt="Luiz Felipe" fill className="object-cover" />
                  </div>
                  <span className="text-[20px] font-bold text-white text-center">Luiz Felipe Gonçalves</span>
                  <span className="text-[15px] font-light text-white text-center leading-[1.3] mt-[4px]">Aluno formado pela<br />Pulse Mais</span>
                </div>
              </div>
            </div>

            {/* DEPOIMENTO 2 */}
            <div className="w-[414px] h-[536px] p-[5px] rounded-[30px] bg-gradient-to-br from-[#FDE08B] via-[#D4AF37] to-[#B38D1E]">
              <div className="w-full h-full rounded-[25px] bg-[#003870] flex flex-col px-[40px] pt-[50px] pb-[40px]">
                <div className="flex-1">
                  <p className="text-[15px] font-normal leading-[1.6] text-white text-left">
                    “O que mais me marcou foi a energia das conexões no ambiente. Foi incrível reencontrar amigos da comunidade de tecnologia e, ao mesmo tempo, conhecer muita gente nova e engajada.”
                  </p>
                </div>
                <div className="flex flex-col items-center shrink-0">
                  <div className="relative w-[120px] h-[120px] rounded-full overflow-hidden shrink-0 mb-[16px]">
                    <Image src="/assents/images/foto-domingos.jpeg" alt="Domingos Bruno" fill className="object-cover" />
                  </div>
                  <span className="text-[20px] font-bold text-white text-center">Domingos Bruno</span>
                  <span className="text-[15px] font-light text-white text-center leading-[1.3] mt-[4px]">Mentor formado pela<br />Pulse Mais</span>
                </div>
              </div>
            </div>

            {/* DEPOIMENTO 3 */}
            <div className="w-[414px] h-[536px] p-[5px] rounded-[30px] bg-gradient-to-br from-[#FDE08B] via-[#D4AF37] to-[#B38D1E]">
              <div className="w-full h-full rounded-[25px] bg-[#003870] flex flex-col px-[40px] pt-[50px] pb-[40px]">
                <div className="flex-1">
                  <p className="text-[15px] font-normal leading-[1.6] text-white text-left">
                    “O que mais me marcou foram as histórias compartilhadas ao longo do evento. Para mim, o Pulsar não é apenas um evento qualquer, mas sim um espaço para mostrar o real impacto que a Pulse Mais vem causando nas vidas de jovens ao longo dos anos, inclusive na minha história.”
                  </p>
                </div>
                <div className="flex flex-col items-center shrink-0">
                  <div className="relative w-[120px] h-[120px] rounded-full overflow-hidden shrink-0 mb-[16px]">
                    <Image src="/assents/images/foto-eyshilla.jpeg" alt="Eyshilla Lima" fill className="object-cover" />
                  </div>
                  <span className="text-[20px] font-bold text-white text-center">Eyshilla Lima</span>
                  <span className="text-[15px] font-light text-white text-center leading-[1.3] mt-[4px]">Aluna formada pela<br />Pulse Mais</span>
                </div>
              </div>
            </div>

            {/* DEPOIMENTO 4 */}

            <div className="w-[414px] h-[536px] p-[5px] rounded-[30px] bg-gradient-to-br from-[#FDE08B] via-[#D4AF37] to-[#B38D1E]">
              <div className="w-full h-full rounded-[25px] bg-[#003870] flex flex-col px-[40px] pt-[50px] pb-[40px]">
                <div className="flex-1">
                  <p className="text-[15px] font-normal leading-[1.6] text-white text-left">
                    “Transformação é algo intrínseco ao DNA da CLM. Apoiar a Pulse Mais é uma forma de ampliar esse impacto. Por isso, para nós, esse patrocínio faz muito sentido. Ele conecta propósito, oportunidade e desenvolvimento profissional de uma forma muito concreta.”
                  </p>
                </div>
                <div className="flex flex-col items-center shrink-0">
                  <div className="relative w-[120px] h-[120px] rounded-full overflow-hidden shrink-0 mb-[16px]">
                    <Image src="/assents/images/foto-fernando.png" alt="Fernando Camargo" fill className="object-cover" />
                  </div>
                  <span className="text-[20px] font-bold text-white text-center">Fernando Camargo</span>
                  <span className="text-[15px] font-light text-white text-center leading-[1.3] mt-[4px]"> CMO CLM investidora do <br />Pulsar 2025</span>
                </div>
              </div>
            </div>

          </div>
        </section>


        {/* Sessão 6.1 - Patrocínio empresarial (Desktop) */}
        <SponsorshipQuotas layout="desktop" className="px-6 pt-[40px] pb-[40px]" />

      {/* Sessão 7 - Empresas Parceiras (Desktop) */}

         <section className="relative w-full mt-[74px] px-6 pb-[100px]">
          <div className="max-w-[1216px] mx-auto flex flex-col items-center">
             <h2 className="text-[48px] font-bold text-white text-center">Empresas Parceiras do Pulsar</h2>
             
             <div className="mt-[50px] flex flex-wrap justify-center gap-[40px] w-full">
                {sponsors2.map((sponsors2, index) => (
                   <div 
                     key={index} 
                     className="w-[420px] h-[200px] bg-white rounded-[15px] flex items-center justify-center relative overflow-hidden p-[30px]"
                   >
                      <div className="relative w-full h-full">
                        <Image 
                          src={sponsors2.logo} 
                          alt={sponsors2.name} 
                          fill 
                          className="object-contain"
                          style={{ transform: `scale(${sponsors2.scaleDesktop ?? 1})` }} 
                        />
                      </div>
                   </div>
                ))}
             </div>
          </div>
        </section>


        {/* Sessão 8 - Empresas Patrocinadoras (Desktop) */}
        <section className="relative w-full mt-[74px] px-6 pb-[100px]">
          <div className="max-w-[1216px] mx-auto flex flex-col items-center">
             <h2 className="text-[48px] font-bold text-white text-center">Empresas Patrocinadoras da Pulse Mais</h2>
             
             <div className="mt-[50px] flex flex-wrap justify-center gap-[40px] w-full">
                {sponsors.map((sponsor, index) => (
                   <div 
                     key={index} 
                     className="w-[430px] h-[220px] bg-white rounded-[15px] flex items-center justify-center relative overflow-hidden p-[20px]"
                   >
                      <div className="relative w-full h-full">
                        <Image 
                          src={sponsor.logo} 
                          alt={sponsor.name} 
                          fill 
                          className="object-contain" 
                          style={{ transform: `scale(${sponsor.scale ?? 1.5})` }}
                        />
                      </div>
                   </div>
                ))}
             </div>
          </div>
        </section>

        <FooterDesktop variant="blue" />
      </main>


{/* MODAL DO FORMS */}
{isModalOpen && (
  <div
    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 px-4"
    onClick={closeModal}
  >
    <div
      role="dialog"
      aria-modal="true"
      className="relative max-h-[90vh] w-full max-w-[340px] overflow-y-auto rounded-[24px] border-[3px] border-[#FDE08B] bg-[#003870] p-[24px] text-white md:max-w-[460px] md:p-[32px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      onClick={(e) => e.stopPropagation()}
    >
      <button
        type="button"
        aria-label="Fechar"
        onClick={closeModal}
        className="absolute right-[16px] top-[10px] text-[26px] leading-none"
      >
        ×
      </button>

      {/* TERMO ABERTO: texto com rolagem e botão para voltar */}
      {openTerm && (
        <div>
          <h3 className="pr-[24px] text-[20px] font-bold leading-[24px]">
            {openTerm === 'privacidade' ? 'Aviso de Privacidade' : 'Termo de Compartilhamento de Dados'}
          </h3>
          <div className="mt-[16px] max-h-[55vh] overflow-y-auto rounded-[12px] bg-white/10 p-[14px]">
            {openTerm === 'privacidade' ? (
              <PrivacyNotice />
            ) : (
              <DataSharingTerm />
            )}
          </div>
          <button
            type="button"
            onClick={() => setOpenTerm(null)}
            className="mt-[16px] w-full rounded-full bg-[#FDE08B] px-[20px] py-[12px] text-[15px] font-bold text-[#003870]"
          >
            Voltar ao formulário
          </button>
        </div>
      )}

      {/* FORMULÁRIO: sempre montado, só escondido quando um termo está aberto (para não perder o que foi digitado) */}
      <div className={openTerm ? 'hidden' : ''}>
        <h3 className="text-[22px] font-bold leading-[26px]">Antes de ir pro WhatsApp</h3>
        <p className="mt-[8px] text-[13px] font-light leading-[18px]">
          Preencha todos os campos para continuar.
        </p>

        <form onSubmit={handleSubmitForm} className="mt-[20px] flex flex-col gap-[12px]">
          <input
            name="nome"
            required
            pattern=".*\S.*\S.*"
            title="Informe o seu nome completo."
            placeholder="Nome"
            className="rounded-[10px] px-[12px] py-[10px] text-[14px] text-[#003870]"
          />
          <input
            name="email"
            type="email"
            required
            placeholder="E-mail"
            className="rounded-[10px] px-[12px] py-[10px] text-[14px] text-[#003870]"
          />
          <input
            name="telefone"
            type="tel"
            required
            pattern=".*\d.*\d.*\d.*\d.*\d.*\d.*\d.*\d.*\d.*\d.*"
            title="Informe um telefone válido, com DDD."
            placeholder="Telefone (com DDD)"
            className="rounded-[10px] px-[12px] py-[10px] text-[14px] text-[#003870]"
          />
          <input
            name="empresa"
            required
            pattern=".*\S.*\S.*"
            title="Informe o nome da sua empresa."
            placeholder="Empresa"
            className="rounded-[10px] px-[12px] py-[10px] text-[14px] text-[#003870]"
          />
          <input
            name="cargo"
            required
            pattern=".*\S.*\S.*"
            title="Informe o seu cargo."
            placeholder="Cargo"
            className="rounded-[10px] px-[12px] py-[10px] text-[14px] text-[#003870]"
          />

          {/* 1. Comunicações (opcional) */}
          <label className="flex items-start gap-[8px] text-[12px] leading-[16px]">
            <input type="checkbox" name="consentimento_comunicacoes" value="Sim" className="mt-[2px]" />
            <span>
              Quero receber e-mails e outras comunicações da Pulse Mais sobre seus projetos, eventos, campanhas de
              arrecadação, oportunidades de parceria e formas de apoiar a organização. (opcional)
            </span>
          </label>

          {/* 2. Oposição: imagem e voz (opcional) */}
          <label className="flex items-start gap-[8px] text-[12px] leading-[16px]">
            <input type="checkbox" name="opor_imagem" value="Sim" className="mt-[2px]" />
            <span>
              Não quero que minha imagem e voz sejam utilizadas individualmente em materiais de divulgação
              institucional e promocional da Pulse Mais. (opcional)
            </span>
          </label>

          {/* 3. Oposição: patrocinadores (opcional) */}
          <label className="flex items-start gap-[8px] text-[12px] leading-[16px]">
            <input type="checkbox" name="opor_patrocinadores" value="Sim" className="mt-[2px]" />
            <span>
              Não quero que meus dados pessoais sejam compartilhados com os patrocinadores do Pulsar 2027 para que
              entrem em contato comigo sobre seus produtos, serviços, eventos e oportunidades comerciais. (opcional){' '}
              <button
                type="button"
                onClick={() => setOpenTerm('compartilhamento')}
                className="underline"
              >
                Ler termo de compartilhamento de dados
              </button>
            </span>
          </label>

          {/* Ciência do Aviso de Privacidade */}
          <p className="text-[11px] leading-[15px] text-white/80">
            Ao continuar, declaro que li e estou ciente do{' '}
            <button type="button" onClick={() => setOpenTerm('privacidade')} className="underline">
              Aviso de Privacidade do Pulsar 2027
            </button>
            , que explica como meus dados pessoais serão utilizados e compartilhados e quais são meus direitos.
          </p>

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-[4px] rounded-full bg-[#FDE08B] px-[20px] py-[12px] text-[15px] font-bold text-[#003870] disabled:opacity-60"
          >
            {isSubmitting ? 'Enviando...' : 'Continuar para o WhatsApp'}
          </button>
        </form>
      </div>
    </div>
  </div>
)}

    </>
  )
}
