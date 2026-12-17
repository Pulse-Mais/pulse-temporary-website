// =====================================================================
// CONTEÚDO DA LP "PROGRAMA PULSE MAIS 2027" (PPM27)
// Tudo o que aparece na página sai deste arquivo, para desktop e mobile.
// =====================================================================

// ---------------------------------------------------------------------
// LINKS (TODO: substituir pelos links definitivos)
// ---------------------------------------------------------------------
export const LINKS = {
  // Todo botão com este link abre o modal de pré-inscrição (ver PRE_INSCRICAO abaixo)
  preInscricao: '#pre-inscricao',
  edital: 'https://canva.link/iffs00yk8wulmkh',
  // Botão "Fale com a Pulse Mais" (abre o WhatsApp em nova aba)
  faleConosco: 'https://api.whatsapp.com/send/?phone=5511919677288&text&type=phone_number&app_absent=0',
}

// ---------------------------------------------------------------------
// IMAGENS
// Enquanto o caminho estiver vazio, aparece um bloco reservado no lugar.
// ---------------------------------------------------------------------
export const IMAGES = {
  hero: '/assents/images/hero-ppm27.png',
}

// ---------------------------------------------------------------------
// ÂNCORAS (menu). Na versão mobile os ids recebem o sufixo "-mobile".
// ---------------------------------------------------------------------
export const SECTION_IDS = {
  sobre: 'sobre',
  programa: 'programa',
  quemPode: 'quem-pode',
  cronograma: 'cronograma',
  faq: 'faq',
} as const

export type SectionId = (typeof SECTION_IDS)[keyof typeof SECTION_IDS]

export const anchorId = (id: SectionId, mobile = false) => (mobile ? `${id}-mobile` : id)

export const NAV_ITEMS: { label: string; id: SectionId }[] = [
  { label: 'Sobre', id: SECTION_IDS.sobre },
  { label: 'Programa', id: SECTION_IDS.programa },
  { label: 'Quem pode', id: SECTION_IDS.quemPode },
  { label: 'Cronograma', id: SECTION_IDS.cronograma },
  { label: 'FAQ', id: SECTION_IDS.faq },
]

export const HEADER_CTA = 'Pré-inscrição'

// Botão "Fazer pré-inscrição" repetido ao longo da página (vídeo, processo seletivo, cursos, encontros)
export const CTA = { desktop: 'Fazer minha pré-inscrição', mobile: 'Fazer pré-inscrição' }

// ---------------------------------------------------------------------
// HERO
// ---------------------------------------------------------------------
export const HERO = {
  badge: 'Formação 100% gratuita',
  // O trecho em "highlight" aparece em amarelo
  title: { start: 'Seu primeiro passo para uma ', highlight: 'carreira em tecnologia' },
  info: 'Início do programa: 08/03/2027 • Término: 11/09/2027',
  buttons: [
    { label: 'Fazer pré-inscrição', href: LINKS.preInscricao },
    { label: 'Edital de Seleção', href: LINKS.edital },
  ],
  description:
    'Formação técnica e socioemocional, mentoria individual, preparação para o mercado de trabalho e uma rede de oportunidades com bolsas de estudo e vagas de emprego.',
}



// ---------------------------------------------------------------------
// O QUE VOCÊ TERÁ NO PULSE MAIS
// icon: 'monitor' | 'plus' | 'arrow' | 'pin' | 'check' | 'clock'
// ---------------------------------------------------------------------
export type IconName = 'monitor' | 'plus' | 'arrow' | 'pin' | 'check' | 'clock'

export const BENEFITS = {
  eyebrow: 'Programa Pulse Mais 2027',
  title: 'O que você terá no Programa Pulse Mais',
  text: 'Promovemos a inclusão produtiva de jovens em tecnologia, com formação técnica e socioemocional rumo ao emprego e ao ensino superior.',
  items: [
    { icon: 'monitor', title: 'Formação', texts: ['Técnica e socioemocional em 5 cursos.'] },
    { icon: 'plus', title: 'Mentoria individual', texts: ['Orientação de carreira.'] },
    { icon: 'arrow', title: 'Rede de oportunidades', texts: ['Conexão com empresas parceiras.'] },
    { icon: 'pin', title: 'Encontros presenciais', texts: ['7 encontros aos sábados obrigatórios das 9h às 13h.'] },
    { icon: 'check', title: 'Certificação', texts: ['Entrega de certificados na formatura.'] },
    { icon: 'arrow', title: 'Projeto prático', texts: ['Projeto de tecnologia com uso de IA.'] },
  ] as { icon: IconName; title: string; texts: string[] }[],
  dataEyebrow: 'Dados da formação',
  // mobileLabel: texto alternativo usado só no mobile (opcional)
  // highlight: card em amarelo para destacar (opcional)
  data: [
    { value: '6 meses', label: 'Duração', highlight: true },
    { value: '92', label: 'Atividades no ciclo' },
    { value: '50', label: 'Aulas síncronas online' },
    { value: '7', label: 'Nº de encontros presenciais', mobileLabel: 'Encontros presenciais' },
    { value: 'Híbrido', label: 'Formato' },
    { value: 'Até 8 h', label: 'Dedicação semanal (2026)' },
  ] as { value: string; label: string; mobileLabel?: string; highlight?: boolean }[],
}

// ---------------------------------------------------------------------
// VÍDEO (YouTube)
// Para trocar o vídeo, use o link de "incorporar" do YouTube (youtube.com/embed/...)
// ---------------------------------------------------------------------
export const VIDEO = {
  title: { desktop: 'Conheça nosso Manifesto', mobile: 'Conheça o Pulse Mais' },
  embedUrl: 'https://www.youtube.com/embed/XsBG0DJPdLk?si=riKgr21h4Mu_NK8q',
}

// ---------------------------------------------------------------------
// QUEM PODE PARTICIPAR
// ---------------------------------------------------------------------
export const REQUIREMENTS = {
  eyebrow: 'Requisitos de 2026 • sujeitos a confirmação para 2027',
  title: 'Quem pode participar',
  items: [
    'Ter de 17 a 26 anos',
    'Cursar ou ter concluído o ensino médio em escola pública ou como bolsista',
    'Ter perfil de baixa renda (1,5 de renda familiar per capta)',
    'Morar em São Paulo ou na Região Metropolitana',
    'Ter disponibilidade de até 8 h por semana',
    'Interesse genuino em construir uma carreira em tecnologia.'
  ],
}

// ---------------------------------------------------------------------
// COMO FUNCIONA NA PRÁTICA
// ---------------------------------------------------------------------
export const FORMAT = {
  eyebrow: 'Formato do programa',
  title: 'Como funciona na prática',
  items: [
    { icon: 'monitor', title: '01 · Aulas ao vivo', texts: ['· 5 cursos de formação técnica e socioemocional.', '· Aulas ao vivo segunda e quarta (turma 1) e terça e quinta (turma 2) das 19h às 21h'] },
    { icon: 'pin', title: '02 · Encontros presenciais', texts: ['· 7 encontros presenciais aos sábados em diferentes etapas do programa.'] },
    { icon: 'clock', title: '03 · Mentoria e projeto', texts: ['· Mentoria individual com profissionais formados pela Pulse Mais.', '· Projeto prático em grupo para solução de problema real utilizando IA.'] },
  ] as { icon: IconName; title: string; texts: string[] }[]
}

// ---------------------------------------------------------------------
// PROCESSO SELETIVO
// ---------------------------------------------------------------------
export const PROCESS = {
  eyebrow: 'Processo seletivo',
  title: 'Processo seletivo',
  steps: [
    { number: '01', title: 'Pré-inscrição', text: 'Registro inicial de interesse.', date: '16/12/2026' },
    { number: '02', title: 'Inscrição', text: 'Preenchimento do formulário completo.', date: '11/01/2027' },
    { number: '03', title: 'Entrevista', text: 'Participação na etapa de entrevista.', date: '26/01/2027' },
    { number: '04', title: 'Seleção', text: 'Resultado e convocação para matrícula.', date: '01/03/2027' },
  ],
}

// ---------------------------------------------------------------------
// CURSOS
// ---------------------------------------------------------------------
export const COURSES = {
  eyebrow: 'Sua jornada de aprendizagem',
  title: 'Cursos',
  text: 'Cronograma oficial do Programa Pulse Mais 2027: 08/03 a 11/09/2027 (27 semanas).',
  // details: cada item vira uma linha do card
  items: [
    {
      title: 'Ferramentas Digitais para o Trabalho',
      duration: '4 semanas',
      details: ['Período: 15/03 a 11/04/2027', 'Modalidade: Síncrono online', 'Objetivo: Capacitar os participantes com conhecimentos fundamentais de ferramentas digitais e de produtividade corporativa (Pacote Office e Google Workspace), com foco intensivo no uso de planilhas (Google Sheets/Excel) para análise de dados e gestão de informações'],
    },
    {
      title: 'Fortalecimento Emocional',
      duration: '3 semanas',
      details: ['Período: 12/04 a 28/04/2027', 'Modalidade: Síncrono online', 'Objetivo: Desenvolver competências socioemocionais, autoconhecimento, inteligência emocional e resiliência em jovens e profissionais, capacitando-os a mapear seus pontos fortes, gerenciar emoções, exercer o protagonismo e navegar com confiança pelas transições do mundo do trabalho.'],
    },
    {
      title: 'Desenvolvimento com IA',
      duration: '13 semanas',
      details: [
        'Período: 10/05 a 09/08/2027',
        'Modalidade: Híbrido (online + presencial)',
        'Objetivo: Capacitar os participantes para compreender os fundamentos da Inteligência Artificial e aplicá-los no desenvolvimento de soluções práticas e projetos reais, promovendo sua inserção e progressão no mercado de trabalho com autonomia, pensamento crítico e postura colaborativa.',
      ],
    },
    {
      title: 'Mercado de Trabalho',
      duration: '4 semanas',
      details: [
        'Período: 16/08 a 06/09/2027',
        'Modalidade: Híbrido (online + presencial)',
        'Objetivo: Capacitar os estudantes para o ingresso e ascensão sustentável no mercado de trabalho, priorizando o setor de tecnologia, por meio do desenvolvimento integrado de competências socioemocionais (soft skills) e técnicas (hard skills).',
      ],
    },
    {
      title: 'Treinamento para Mentoria',
      duration: '1 semana',
      details: ['Período: 03/05 a 05/05/2027', 'Modalidade: Síncrono online', 'Objetivo: alinhamento sobre como ira funcionar as mentorias e explicação do manual do mentorado.'],
    },
    {
      title: 'Mentoria individual',
      duration: '13 semanas',
      details: ['Período: 10/05 a 08/08/2027', 'Modalidade: Online', 'Objetivo: 12 encontros e conexão inicial com mentor(a).'],
    },
  ],
}

// ---------------------------------------------------------------------
// ENCONTROS PRESENCIAIS
// ---------------------------------------------------------------------
export const MEETINGS = {
  eyebrow: 'Cronograma presencial',
  title: 'Encontros presenciais',
  items: [
    { date: '13/03/2027', title: 'Recepção e abertura' },
    { date: '10/04/2027', title: 'Checkpoint 1' },
    { date: '08/05/2027', title: 'Checkpoint 2' },
    { date: '03/07/2027', title: 'Kick-off do projeto prático de desenvolvimento com IA' },
    { date: '07/08/2027', title: 'Demo Day e apresentação final do curso Desenvolvimento com IA' },
    { date: '28/08/2027', title: 'Roda de conversa com profissionais de tecnologia no curso Mercado de Trabalho' },
    { date: '11/09/2027', title: 'Formatura' },
  ],
}

// ---------------------------------------------------------------------
// NOSSO IMPACTO
// color: 'blue' | 'navy' | 'green' | 'yellow'
// ---------------------------------------------------------------------
export type CardColor = 'blue' | 'navy' | 'green' | 'yellow'

export const IMPACT = {
  eyebrow: 'Impacto que transforma',
  title: 'Nosso impacto até nov/2026',
  items: [
    { value: '+1200', label: 'jovens atingidos', color: 'blue' },
    { value: '240', label: 'formados', color: 'navy' },
    { value: '53', label: 'bolsas de estudo', color: 'green' },
    { value: '+150', label: 'empregados', color: 'yellow' },
  ] as { value: string; label: string; color: CardColor }[],
}

// ---------------------------------------------------------------------
// EDITAL + PERGUNTAS FREQUENTES
// ---------------------------------------------------------------------
export const EDITAL = {
  title: 'Conheça o edital de seleção',
  button: 'Edital de Seleção',
}

export const FAQ = {
  title: 'Perguntas frequentes',
  // TODO: o design só traz a resposta da 1ª pergunta
  items: [
    { question: 'A formação é gratuita?', answer: 'Sim. A formação é 100% gratuita.' },
    { question: 'Como são as aulas e os encontros?', answer: 'As aulas acontecem de forma on-line ao vivo às segunda e quarta (turma 1) e terça e quinta (turma 2), das 19h às 21h . Os encontros presenciais são obrigatórios e acontecem aos sábados das 9h às 13h' },
    { question: 'Ainda posso me inscrever na edição 2027?', answer: 'Sim! As pré-inscrições terminam no dia 11/01/2027' },
    { question: 'A formação oferece certificado?', answer: 'Sim e será entregue na formatura' },
  ],
  contactText: 'Ficou com alguma dúvida?',
  contactButton: 'Fale com a Pulse Mais',
}

// ---------------------------------------------------------------------
// NOSSOS INVESTIDORES (mesmo padrão de cards de logo da LP do Pulsar)
// scale: zoom da logo dentro do card (padrão 1 = logo inteira, centralizada)
// ---------------------------------------------------------------------
export const INVESTORS = {
  title: 'Nossos Investidores',
  items: [
    { name: 'SYN', logo: '/assents/logos/syn-logo.svg' },
  ] as { name: string; logo: string; scale?: number }[],
}

// No design o texto aparece só no rodapé mobile
export const FOOTER_TEXT = 'Edital de Seleção - Programa Pulse Mais 2027'

// ---------------------------------------------------------------------
// MODAL DE PRÉ-INSCRIÇÃO
// Abre ao clicar em qualquer botão de pré-inscrição. Todos os campos são obrigatórios.
// ---------------------------------------------------------------------
export const PRE_INSCRICAO = {
  // Apps Script da planilha de pré-inscrições do PPM27.
  // Se ficar vazio, nada é enviado: as respostas só aparecem no console do navegador.
  endpoint: 'https://script.google.com/macros/s/AKfycbzVwgeKfBxXSJ5gtz2vqvo5OwXG5QExzum9SEh0i8SFE2L36eOIula2N63oGxlBLKWw9w/exec',
  title: 'Faça sua pré-inscrição',
  subtitle: 'Programa Pulse Mais 2027. Todos os campos são obrigatórios.',
  submit: 'Enviar pré-inscrição',
  submitting: 'Enviando...',
  success: {
    title: 'Pré-inscrição enviada!',
    text: 'Recebemos seus dados. Fique de olho no seu e-mail e no WhatsApp para os próximos passos.',
    button: 'Fechar',
  },
  sendError: 'Não foi possível enviar agora. Verifique sua conexão e tente novamente.',
  fields: {
    nome: { label: 'Nome completo', placeholder: 'Seu nome e sobrenome' },
    email: { label: 'Digite seu melhor e-mail', placeholder: 'seuemail@exemplo.com' },
    nascimento: { label: 'Data de nascimento', placeholder: 'DD/MM/AAAA' },
    telefone: { label: 'Telefone com WhatsApp', placeholder: '(11) 91234-5678' },
    carreira: {
      label: 'Você quer desenvolver uma carreira em tecnologia?',
      options: ['Sim, tenho certeza', 'Tenho interesse, mas não tenho certeza', 'Não'],
    },
    resideSp: {
      label: 'Você reside em São Paulo ou Região Metropolitana?',
      options: ['Sim', 'Não'],
    },
    renda: {
      label: 'Qual é a renda somada de todos que moram com você?',
      options: [
        'Até R$ 2.118,00 (Até 1,5 Salário Mínimo)',
        'Acima de R$ 4.236,00 (Mais de 3 Salários Mínimos)',
        'Entre R$ 2.118,01 e R$ 4.236,00 (De 1,5 a 3 Salários Mínimos)',
      ],
    },
    pessoas: { label: 'Quantas pessoas moram na sua casa, incluindo você?', placeholder: 'Ex: 4' },
  },
  errors: {
    required: 'Campo obrigatório.',
    nome: 'Informe seu nome e sobrenome.',
    email: 'Informe um e-mail válido.',
    nascimento: 'Informe uma data válida no formato DD/MM/AAAA.',
    telefone: 'Informe um celular válido com DDD, ex: (11) 91234-5678.',
    option: 'Selecione uma opção.',
    pessoas: 'Informe um número entre 1 e 30.',
  },
}
