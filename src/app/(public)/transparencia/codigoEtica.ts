// =====================================================================
// CÓDIGO DE ÉTICA E CONDUTA - conteúdo exibido no modal da página Transparência
// Cada capítulo tem uma lista de blocos:
//   - texto simples (string) = parágrafo
//   - { bullets: [...] }     = lista com marcadores
//   - { roman: [...] }       = lista com algarismos romanos (I, II, III...)
// =====================================================================

export type EthicsBlock = string | { bullets: string[] } | { roman: string[] }

export type EthicsChapter = {
  title: string
  blocks: EthicsBlock[]
}

export const ETHICS_CODE = {
  title: 'Código de Ética e Conduta',
  organization: 'Associação Pulse Mais',
  chapters: [
    {
      title: '1. Finalidade e objetivos',
      blocks: [
        '1.1. O presente Código de Ética e Conduta estabelece os princípios, valores, padrões de integridade e diretrizes de conduta o que devem orientar a atuação da Associação Pulse Mais (“Pulse Mais” ou “Associação”), bem como das pessoas físicas e jurídicas que atuem em seu nome, interesse ou benefício, ou que com ela mantenham relação institucional, profissional, voluntária, contratual ou de parceria.',
        '1.2. O Código tem como objetivos e finalidades:',
        {
          bullets: [
            'Proteger a missão institucional, objetivos estatutários, reputação, recursos, ativos e interesses institucionais da Associação;',
            'Promover uma cultura institucional baseada em ética, integridade, respeito, diversidade, transparência, responsabilidade, equidade e confiança;',
            'Ter o interesse, a proteção e a dignidade dos jovens como referência central para as decisões e para a atuação da Associação;',
            'Promover um ambiente seguro, respeitoso e inclusivo para os jovens atendidos pela Associação e para todas as pessoas que participem de suas atividades;',
            'Assegurar que a atuação da Associação observe a legislação, o Estatuto Social, suas deliberações internas e os compromissos assumidos perante beneficiários, associados, parceiros, patrocinadores, doadores, fornecedores, órgãos públicos e demais partes relacionadas;',
            'Prevenir, identificar e tratar situações que possam representar riscos éticos, jurídicos, financeiros, operacionais, reputacionais, de integridade, de proteção de dados e informações, bem como outros riscos que possam comprometer a missão, a sustentabilidade ou a credibilidade institucional da Associação;',
            'Fortalecer mecanismos de governança, controles internos, gestão de riscos, transparência e responsabilização, de forma proporcional à natureza e à dimensão das atividades desenvolvidas pela Associação; e,',
            'Estabelecer bases institucionais de integridade e conformidade compatíveis com boas práticas de governança aplicáveis às organizações da sociedade civil, inclusive tendo em vista eventual celebração de parcerias com o Poder Público, obtenção de certificações, qualificações ou reconhecimento institucional, quando aplicáveis.',
          ],
        },
        '1.3. Nenhuma meta, resultado, vantagem econômica, interesse pessoal, institucional ou de terceiros, inclusive oportunidade de captação, ou interesse de financiador, poderá justificar a violação da legislação aplicável, do Estatuto Social, deste Código ou dos demais atos normativos internos da Associação.',
      ],
    },
    {
      title: '2. Abrangência e aplicação',
      blocks: [
        '2.1. Este Código aplica-se, no que couber, aos associados, integrantes dos órgãos de administração e fiscalização, empregados, estagiários, aprendizes, voluntários, mentores, prestadores de serviços, fornecedores, parceiros e demais terceiros que atuem em nome, interesse ou benefício da Associação, bem como aos jovens participantes e demais pessoas atendidas pela Pulse Mais, observadas as disposições aplicáveis a cada vínculo.',
        '2.2. As disposições deste Código devem ser observadas nas atividades realizadas em nome ou em benefício da Pulse Mais, sejam elas presenciais ou realizadas por meios digitais.',
        '2.3. O Código complementa o Estatuto Social e os demais instrumentos que disciplinem as relações com a Associação, sem afastar as obrigações previstas na legislação aplicável.',
      ],
    },
    {
      title: '3. Identidade institucional',
      blocks: [
        '3.1. Missão: Impulsionar jovens talentos de baixa renda a conquistar carreiras em tecnologia.',
        '3.2. Visão: Empoderar milhares de jovens a ingressarem no mercado e no mundo da tecnologia, reduzindo desigualdades socioeconômicas.',
        '3.3. Valores: Jovem em primeiro lugar; Ousar, Construir e Adaptar; Acreditamos na transparência; Diversidade para impulsionar o impacto; A confiança é nossa base.',
      ],
    },
    {
      title: '4. Princípios éticos',
      blocks: [
        'Nossa atuação como associação civil sem fins lucrativos rege-se pelos princípios da legalidade e integridade, centralidade dos jovens, respeito e inclusão, transparência e responsabilidade, impessoalidade e imparcialidade, confidencialidade e proteção de informações, não retaliação, e sustentabilidade institucional.',
      ],
    },
    {
      title: '5. Condutas esperadas e Não permitidas',
      blocks: [
        '5.1. Condutas esperadas: São esperadas das pessoas abrangidas por este Código condutas pautadas pela ética, respeito e boa-fé, tratando todas as pessoas com dignidade, declarando situações de conflito de interesses, protegendo os jovens, utilizando os recursos da Associação exclusivamente para as finalidades autorizadas e buscando orientação diante de dúvidas ou dilemas éticos.',
        '5.2. Condutas vedadas: É vedado praticar discriminação, assédio ou abuso de poder, favor indevidamente pessoas ou organizações, fraudar ou omitir deliberadamente informações relevantes, expor ou utilizar dados pessoais sem base legal, ou utilizar o nome, a posição, os recursos ou ativos da Associação para benefício particular.',
        '5.3. Situações de conflito de interesses. Situações de conflito de interesses, reais, potenciais ou aparentes, devem ser comunicadas à Associação e, quando aplicável, a pessoa envolvida deverá se abster de participar da decisão ou atividade relacionada ao conflito.',
        '5.4. É vedada a retaliação contra qualquer pessoa que, de boa-fé, comunique dúvida, preocupação ou possível violação deste Código ou da legislação aplicável.',
      ],
    },
    {
      title: '6. Proteção e relacionamento seguro com jovens',
      blocks: [
        'A relação deve ser sempre educativa, profissional e respeitosa. Encontros individuais e interações digitais devem ocorrer exclusivamente dentro do formato, local e horário definidos pelo programa. É proibida a cobrança de valores, favores ou exclusividade do jovem em troca de oportunidades. A imagem e histórias de vida dos jovens jamais devem ser exploradas ou divulgadas de forma vexatória ou que possa comprometer sua dignidade.',
      ],
    },
    {
      title: '7. Diversidade, equidade, inclusão e acessibilidade',
      blocks: [
        'A Pulse Mais valoriza a diversidade, a equidade e a inclusão, promovendo um ambiente baseado no respeito à dignidade e às diferenças individuais. É proibida qualquer forma de discriminação baseadas em raça, cor, etnia, gênero, orientação sexual, identidade de gênero, deficiência, idade, religião, origem, condição socioeconômica ou qualquer outra característica ou condição pessoal.',
      ],
    },
    {
      title: '8. Prevenção e enfrentamento ao assédio, discriminação e violência',
      blocks: [
        '8.1. A Pulse Mais não tolera qualquer forma de assédio moral ou sexual, discriminação, violência, abuso de poder, intimidação, constrangimento, exploração, importunação ou qualquer outra conduta que viole a dignidade, integridade, segurança ou liberdade de qualquer pessoa.',
        '8.2. As condutas previstas neste capítulo são vedadas independentemente de ocorrerem presencialmente ou por meios digitais e serão consideradas especialmente graves quando praticadas mediante abuso de autoridade, posição, confiança, vulnerabilidade ou influência decorrente da relação mantida com a Pulse Mais.',
        '8.3. Qualquer pessoa que tenha conhecimento de situação que possa caracterizar violação deste Código poderá realizar relato pelos canais disponibilizados pela Pulse Mais. Os relatos serão tratados com confidencialidade, imparcialidade, diligência e respeito aos direitos das pessoas envolvidas.',
        '8.4. A Pulse Mais poderá adotar medidas preventivas ou cautelares para proteger as pessoas envolvidas, preservar a integridade das atividades e impedir a continuidade ou agravamento da conduta, sem que tais medidas representem antecipação de responsabilidade.',
        '8.5. As situações relatadas serão apuradas de acordo com a natureza e gravidade dos fatos, assegurados o contraditório e a ampla defesa quando cabíveis, bem como o tratamento adequado de dados pessoais e informações sensíveis.',
        '8.6. A confirmação de violação deste Código poderá resultar, conforme a gravidade dos fatos, a posição ocupada pelo infrator, a natureza do vínculo e as circunstâncias do caso, na adoção de uma ou mais das seguintes medidas:',
        {
          roman: [
            'advertência ou orientação formal;',
            'suspensão ou afastamento de atividades, funções ou posições;',
            'destituição de função, cargo ou representação institucional, observadas as competências e os procedimentos previstos no Estatuto Social;',
            'rescisão ou encerramento do vínculo contratual, inclusive por justa causa quando legalmente cabível;',
            'exclusão ou desligamento da Associação, quando cabível e observados o Estatuto Social e o devido processo;',
            'impedimento ou não contratação futura pela Associação, inclusive quando houver histórico comprovado de conduta incompatível com este Código;',
            'suspensão, encerramento ou não renovação da relação com fornecedores, parceiros, doadores, patrocinadores ou outras organizações, quando a pessoa física ou jurídica envolvida, seus administradores, representantes ou pessoas que atuem em seu nome apresentarem conduta incompatível com este Código ou com os padrões de integridade da Associação;',
            'obrigação de ressarcimento e/ou indenização pelos danos causados, quando juridicamente cabível;',
            'comunicação às autoridades competentes, quando os fatos puderem caracterizar ilícito civil, administrativo ou criminal.',
          ],
        },
        '8.7. A aplicação das medidas previstas neste capítulo não exclui a possibilidade de adoção cumulativa de outras providências administrativas, contratuais ou judiciais cabíveis, nem afasta eventual responsabilidade civil ou criminal.',
        '8.8. Na contratação, manutenção ou renovação de qualquer vínculo, a Pulse Mais poderá considerar informações comprovadamente relevantes sobre o histórico de conduta ética e de integridade da pessoa física ou jurídica, inclusive violações anteriores deste Código ou de normas equivalentes, práticas de assédio, discriminação, violência, fraude, corrupção ou outras condutas incompatíveis com os valores e requisitos de integridade da Associação, observada a legislação aplicável.',
        '8.9. É vedada qualquer forma de retaliação, ameaça, intimidação ou prejuízo contra pessoa que, de boa-fé, realize um relato, participe de uma apuração ou colabore para esclarecimento dos fatos.',
        '8.10. O relato comprovadamente falso, realizado de má-fé com a finalidade de prejudicar outra pessoa, também constitui violação deste Código e poderá ensejar as medidas indicadas nos itens 8.6 e 8.7.',
      ],
    },
    {
      title: '9. Conflitos de interesses e partes relacionadas',
      blocks: [
        '9.1. As pessoas abrangidas por este Código devem atuar de forma independente, imparcial e no melhor interesse da Pulse Mais, evitando situações em que interesses pessoais, familiares, profissionais, financeiros, políticos ou de terceiros possam interferir, ou aparentem interferir, no exercício de suas funções ou na tomada de decisões.',
        '9.2. Conflitos de interesses reais, potenciais ou aparentes devem ser declarados imediatamente. A pessoa envolvida deverá se abster de participar de discussões, decisões, contratações ou outras atividades relacionadas ao conflito, sempre que aplicável.',
        '9.3. Consideram-se situações que podem caracterizar conflito de interesses, entre outras, a existência de vínculo familiar, afetivo, societário, profissional, comercial ou financeiro com pessoa ou organização que mantenha ou pretenda manter relação com a Pulse Mais, bem como a existência de interesse pessoal em decisão ou contratação realizada pela Associação.',
        '9.4. É vedado utilizar cargo, função, informação, relacionamento ou influência decorrente da atuação junto à Pulse Mais para obter, direta ou indiretamente, vantagem indevida para si, familiares ou terceiros.',
        '9.5. Impedimentos legais: A Pulse Mais realizará, previamente à eleição ou indicação para cargos de direção ou conselho, as verificações necessárias quanto às hipóteses de impedimento previstas na legislação aplicável, inclusive aquelas relacionadas às parcerias com o Poder Público previstas no art. 39, inciso III, da Lei nº 13.019/2014. A declaração correspondente deverá ser realizada, sem prejuízo à possibilidade de a Associação solicitar a apresentação de documentos comprobatórios da idoneidade e lisura do(a) candidato(a).',
        '9.6. Pessoas Expostas Politicamente (PEP). A condição de Pessoa Exposta Politicamente, de familiar ou de pessoa estreitamente relacionada a PEP deverá ser informada quando relevante para a avaliação de riscos de integridade, conflitos de interesses ou relações com o Poder Público. A condição de PEP, por si só, não constitui impedimento à relação com a Pulse Mais, mas poderá ensejar diligências e medidas adicionais de prevenção e gestão de riscos.',
        '9.7. Partes relacionadas. Contratações, operações ou decisões que envolvam dirigentes, conselheiros, associados, empregados, seus familiares ou pessoas jurídicas com as quais mantenham vínculo relevante deverão ser conduzidas com transparência, critérios objetivos e condições compatíveis com as praticadas em operações entre partes independentes, sempre que aplicável.',
        '9.8. Identificado conflito de interesses que não possa ser adequadamente prevenido ou mitigado, a pessoa envolvida deverá se abster de participar da decisão, contratação, operação ou atividade relacionada ao conflito. A situação e as medidas eventualmente necessárias para sua adequada gestão serão tratadas pelo órgão ou responsável competente, de acordo com a natureza do vínculo e as competências para deliberação sobre o tema estabelecidas no Estatuto Social, no Regimento Interno e neste Código.',
        '9.9. Quando o conflito envolver membro da Diretoria Executiva, do Conselho de Administração ou do Conselho Fiscal, a pessoa envolvida deverá se abster de participar das discussões, decisões ou atos relacionados ao conflito, cabendo ao órgão competente adotar as medidas previstas no Estatuto Social, no Regimento Interno e neste Código.',
        '9.10. As situações de conflito de interesses deverão ser registradas e, quando necessário, acompanhadas das respectivas medidas adotadas para sua prevenção, mitigação ou tratamento, observados os requisitos de confidencialidade e proteção de dados aplicáveis.',
      ],
    },
    {
      title: '10. Relações com o Poder Público e Parcerias Institucionais',
      blocks: [
        '10.1. A relação da Pulse Mais com órgãos e entidades do Poder Público deverá observar a legalidade, a transparência, a impessoalidade, a integridade e o interesse público, sendo vedada qualquer prática que possa caracterizar favorecimento indevido, corrupção, fraude ou obtenção de vantagem indevida.',
        '10.2. Nas parcerias celebradas com o Poder Público, a Pulse Mais deverá observar a legislação aplicável, o instrumento jurídico celebrado, o plano de trabalho e as demais condições e obrigações estabelecidas, mantendo registros adequados das atividades, despesas e decisões relacionadas à execução da parceria.',
        '10.3. Nas parcerias submetidas à Lei nº 13.019/2014, a Pulse Mais observará, além das demais disposições aplicáveis, os deveres de transparência, prestação de contas, execução do objeto e utilização dos recursos conforme o instrumento da parceria e o respectivo plano de trabalho.',
        '10.4. A utilização de recursos públicos deverá observar exclusivamente as finalidades, condições e despesas autorizadas no instrumento da parceria e na legislação aplicável, sendo vedada sua utilização para finalidade diversa ou em desacordo com as regras estabelecidas.',
        '10.5. O uso indevido de recursos públicos ou o descumprimento das obrigações da parceria poderá ensejar a aplicação das medidas administrativas, disciplinares, contratuais e judiciais cabíveis, inclusive a restituição ou o ressarcimento de valores, observados o devido processo e as competências previstas no Estatuto Social e nas normas internas aplicáveis.',
        '10.6. Sempre que aplicável e proporcional à estrutura da parceria, a Pulse Mais adotará segregação de funções e controles internos destinados a reduzir riscos de fraude, conflito de interesses, erro ou utilização indevida de recursos, especialmente nas etapas de execução, aprovação, pagamento e prestação de contas.',
        '10.7. As interações com agentes públicos deverão ocorrer de forma institucional, transparente e documentada quando pertinente, sendo vedado oferecer, prometer, autorizar, solicitar ou receber qualquer vantagem indevida, direta ou indiretamente, em razão da relação institucional ou da atuação da Pulse Mais.',
      ],
    },
    {
      title: '11. Relação com terceiros',
      blocks: [
        '11.1. As relações com fornecedores, prestadores de serviços, parceiros, patrocinadores, doadores, consultores e demais terceiros deverão ser conduzidas com profissionalismo, respeito, boa-fé, transparência e observância da legislação aplicável, do Estatuto Social e deste Código.',
        '11.2. A seleção e contratação de terceiros deverão observar critérios objetivos e compatíveis com a natureza, relevância e risco da relação, vedado qualquer favorecimento indevido ou utilização da relação para benefício particular.',
        '11.3. Nas contratações ou operações que envolvam pessoas abrangidas pelo item 9 deste Código, seus familiares ou pessoas jurídicas com as quais mantenham vínculo relevante, deverão ser observadas as regras de conflitos de interesses e partes relacionadas, inclusive quanto à declaração de eventual conflito, impedimento e abstenção na tomada de decisão.',
        '11.4. Sempre que necessário, a Pulse Mais poderá realizar diligências sobre terceiros para avaliar sua idoneidade, reputação, capacidade de cumprimento das obrigações assumidas e riscos de integridade relacionados à contratação ou à manutenção da relação.',
        '11.5. Os terceiros que atuem em nome ou em benefício da Pulse Mais deverão observar, no que lhes for aplicável, os princípios e padrões estabelecidos neste Código e nos instrumentos contratuais ou institucionais celebrados com a Associação.',
        '11.6. O descumprimento das obrigações assumidas ou dos padrões de integridade aplicáveis poderá ensejar a adoção das medidas cabíveis, inclusive suspensão ou encerramento da relação, observados o instrumento celebrado e as competências previstas no Estatuto Social.',
      ],
    },
    {
      title: '12. Integridade Financeira e Uso de Recursos',
      blocks: [
        '12.1. A Pulse Mais, na condição de associação civil sem fins lucrativos, deverá observar os requisitos legais e estatutários aplicáveis à manutenção de suas imunidades, isenções, certificações e demais benefícios ou qualificações institucionais. É dever das pessoas abrangidas por este Código contribuir para a preservação da regularidade jurídica, fiscal, contábil e documental da Associação.',
        '12.2. A Pulse Mais não tolera corrupção, fraude, apropriação ou utilização indevida de recursos, registros financeiros ou contábeis falsos ou incompletos, nem a manutenção de recursos ou movimentações financeiras não registradas. Todas as receitas, despesas, doações e demais movimentações financeiras deverão ser devidamente registradas, documentadas e realizadas de acordo com as finalidades institucionais e as normas aplicáveis.',
        '12.3. O descumprimento das disposições deste capítulo poderá ensejar a adoção das medidas administrativas, disciplinares, contratuais, civis ou judiciais cabíveis, observados o devido processo, o direito de defesa e as competências estabelecidas no Estatuto Social e no Regimento Interno da Pulse Mais.',
      ],
    },
    {
      title: '13. Propriedade Intelectual e Ativos Institucionais',
      blocks: [
        '13.1. Os recursos, equipamentos, documentos, materiais, sistemas, informações, marcas, conteúdos, metodologias, projetos e demais ativos da Pulse Mais deverão ser utilizados exclusivamente para finalidades institucionais legítimas, observadas as autorizações e responsabilidades aplicáveis.',
        '13.2. É vedada a utilização, reprodução, divulgação, apropriação ou exploração indevida de ativos ou direitos de propriedade intelectual da Pulse Mais ou de terceiros, inclusive após o encerramento do vínculo, quando houver dever de confidencialidade ou outras obrigações aplicáveis.',
        '13.3. Os bens e recursos da Pulse Mais deverão ser preservados e utilizados de forma responsável, sendo vedado seu uso para benefício pessoal ou de terceiros, salvo quando expressamente autorizado e compatível com as finalidades institucionais.',
        '13.4. A criação, utilização ou transferência de materiais, conteúdos, metodologias ou outros ativos desenvolvidos no âmbito das atividades da Pulse Mais deverá observar os direitos de propriedade intelectual aplicáveis e os instrumentos celebrados com colaboradores, voluntários, prestadores, parceiros ou terceiros.',
        '13.5. O descumprimento das disposições deste capítulo poderá ensejar as medidas cabíveis previstas neste Código, no Estatuto Social, nos instrumentos aplicáveis e na legislação.',
      ],
    },
    {
      title: '14. Gestão de Presentes e Hospitalidades',
      blocks: [
        '14.1. Presentes, convites e hospitalidades somente poderão ser oferecidos ou aceitos quando tiverem finalidade institucional legítima, forem razoáveis e não gerarem expectativa de reciprocidade, favorecimento ou obrigação.',
        '14.2. É vedado oferecer ou aceitar presentes, convites, hospitalidades ou outras cortesias que possam influenciar, ou aparentar influenciar, decisões, contratações ou relações institucionais, bem como valores em dinheiro ou equivalentes, independentemente de sua finalidade.',
      ],
    },
    {
      title: '15. Proteção de Dados, Privacidade e Tecnologia',
      blocks: [
        '15.1. As pessoas abrangidas por este Código deverão tratar dados pessoais e informações confidenciais de forma legítima, responsável e segura, observando a legislação aplicável e as normas internas da Pulse Mais.',
        '15.2. O uso de ferramentas de Inteligência Artificial deverá observar os mesmos deveres de confidencialidade, segurança e proteção de dados, sendo vedada a inserção de dados pessoais sensíveis, informações confidenciais ou dados financeiros da Pulse Mais ou dos jovens atendidos em plataformas não autorizadas.',
        '15.3. O descumprimento das disposições deste capítulo poderá ensejar as medidas cabíveis previstas neste Código, no Estatuto Social e na legislação aplicável.',
      ],
    },
    {
      title: '16. Comunicação e Representação Institucional',
      blocks: [
        '16.1. A comunicação institucional da Pulse Mais deverá ser pautada pela veracidade, transparência, respeito, responsabilidade e proteção de sua reputação e imagem. As manifestações oficiais perante imprensa, Poder Público, parceiros, patrocinadores, doadores, beneficiários ou terceiros somente poderão ser realizadas por pessoas formalmente autorizadas, que deverão distinguir posicionamentos pessoais de manifestações institucionais.',
        '16.2. A utilização do nome, marca, logotipo, imagem, materiais, projetos, resultados, canais ou demais elementos de identidade da Pulse Mais deverá observar sua finalidade institucional e as autorizações aplicáveis, sendo vedado seu uso para promoção pessoal, campanhas político-partidárias, interesses particulares, publicidade ou endossos não autorizados.',
        '16.3. A divulgação de informações, imagens, depoimentos ou histórias relacionadas aos jovens atendidos deverá observar as autorizações aplicáveis, a proteção de dados, a dignidade e o melhor interesse dos jovens, sendo vedada qualquer exposição vexatória, discriminatória ou que possa comprometer sua imagem, privacidade ou segurança.',
        '16.4. É vedada a divulgação deliberada de informações falsas, enganosas ou que possam induzir terceiros a erro sobre a atuação, resultados, recursos, parcerias ou projetos da Pulse Mais.',
        '16.5. O descumprimento deste capítulo poderá ensejar as medidas cabíveis previstas neste Código, no Estatuto Social e na legislação aplicável.',
      ],
    },
    {
      title: '17. Governança e Tomada de Decisão',
      blocks: [
        '17.1. Conselheiros, dirigentes e associados deverão atuar de acordo com as finalidades institucionais da Pulse Mais, observando o Estatuto Social, as normas internas e o melhor interesse da Associação e dos jovens atendidos.',
        '17.2. As decisões deverão ser tomadas de forma responsável, imparcial e fundamentada, considerando os riscos relevantes e, quando necessário, contando com informações ou pareceres técnicos adequados à matéria.',
        '17.3. Pessoas que estejam em situação de conflito de interesses deverão observar as regras de declaração, impedimento e abstenção previstas no item 9 deste Código, não participando da discussão ou decisão relacionada ao conflito.',
        '17.4. As decisões e atos relevantes deverão ser devidamente registrados, de forma a assegurar transparência, rastreabilidade e prestação de contas, observadas as regras de confidencialidade e proteção de dados aplicáveis.',
        '17.5. É nulo, para todos os efeitos institucionais, o ato praticado em nome da Pulse Mais por pessoa que não detenha competência ou autorização para sua prática, sem prejuízo da apuração de responsabilidade e da aplicação das medidas cabíveis à pessoa responsável.',
      ],
    },
    {
      title: '18. Relatos, Apuração e Proteção contra Retaliações',
      blocks: [
        '18.1. Qualquer pessoa poderá comunicar, de boa-fé, dúvidas, preocupações ou suspeitas de violação deste Código, do Estatuto Social ou da legislação aplicável, pelos canais disponibilizados pela Pulse Mais. Não será exigida certeza sobre a ocorrência da irregularidade para a realização do relato.',
        '18.2. É proibida qualquer forma de retaliação contra quem, de boa-fé, realizar um relato, buscar orientação ou colaborar com uma apuração. A Pulse Mais poderá adotar medidas protetivas ou cautelares sempre que necessárias para preservar a integridade das pessoas envolvidas ou evitar agravamento dos fatos.',
        '18.3. Os relatos serão tratados de forma imparcial, diligente e proporcional, com preservação da confidencialidade das informações e observância do devido processo, do contraditório e da ampla defesa, quando aplicáveis.',
        '18.4. Confirmada a violação, poderão ser adotadas medidas proporcionais à natureza e à gravidade da conduta, incluindo orientação ou medida corretiva, advertência, suspensão, afastamento de atividades ou funções, encerramento de vínculo, exclusão da Associação quando cabível, rescisão contratual, ressarcimento ou reporte às autoridades competentes, observadas as competências previstas no Estatuto Social e na legislação aplicável.',
        '18.5. Relatos comprovadamente falsos, realizados de má-fé com a finalidade de prejudicar terceiros, também poderão ensejar medidas cabíveis.',
        '18.6. As regras e procedimentos para recebimento, tratamento e apuração de relatos, bem como para aplicação das medidas decorrentes de violações deste Código, serão disciplinados em normas internas específicas, observadas as competências estabelecidas no Estatuto Social.',
      ],
    },
  ] as EthicsChapter[],
}
