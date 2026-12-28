export const site = {
  name: 'Vértice & Vargas',
  fullName: 'Vértice & Vargas Advocacia',
  discipline: 'Advocacia',
  tagline: 'Direito empresarial e contratos',
  city: 'São Paulo',
  oab: 'OAB/SP 000.000',
  oabNote: 'OAB/SP 000.000 (fictícia)',
  oabHero: 'OAB/SP 000.000 (fictício)',
  notice: 'Projeto conceitual para fins de portfólio. Marca, pessoas e dados são fictícios.',
  email: 'contato@verticevargas.example',
  phone: '(11) 0000-0000',
  phoneHref: 'tel:+551100000000',
  addressLine1: 'Av. Brigadeiro Faria Lima, 0000',
  addressLine2: 'Itaim Bibi, São Paulo/SP',
  addressFull: 'Av. Brigadeiro Faria Lima, 0000 — Itaim Bibi, São Paulo/SP',
  hours: 'Segunda a sexta, das 9h às 18h',
  hoursNote: 'Horário de Brasília',
  siteUrl: 'https://vertice-vargas.example/',
  sourceLabel: 'CNJ — Justiça em Números 2026',
  sourceUrl:
    'https://www.cnj.jus.br/justica-em-numeros-2026-estoque-de-processos-cai-em-ano-de-maior-demanda-da-serie-historica/',
  sourceCredit: 'Dados: CNJ — Justiça em Números 2026',
} as const

export const navItems = [
  { label: 'Atuação', href: '#atuacao' },
  { label: 'Método', href: '#metodo' },
  { label: 'Panorama', href: '#panorama' },
  { label: 'Sócios', href: '#socios' },
  { label: 'Contato', href: '#contato' },
] as const

export const footerNav = [
  { label: 'Atuação', href: '#atuacao' },
  { label: 'Manifesto', href: '#manifesto' },
  { label: 'Método', href: '#metodo' },
  { label: 'Panorama', href: '#panorama' },
  { label: 'Sócios', href: '#socios' },
  { label: 'Leituras', href: '#leituras' },
  { label: 'Dúvidas', href: '#duvidas' },
  { label: 'Contato', href: '#contato' },
] as const

export const hero = {
  eyebrow: 'Direito empresarial e contratos · São Paulo',
  titleLines: ['Decisões que não esperam,', 'contratos que sustentam.'],
  subtitle:
    'Assessoria jurídica para empresas que cresceram mais rápido do que a própria estrutura.',
  primaryCta: { label: 'Agendar conversa', href: '#contato' },
  secondaryCta: { label: 'Conhecer a atuação', href: '#atuacao' },
  areas: [
    { index: '01', label: 'Societário' },
    { index: '02', label: 'Contratos' },
    { index: '03', label: 'Contencioso' },
    { index: '04', label: 'Compliance' },
  ],
} as const

export const manifesto = {
  eyebrow: 'Manifesto',
  segments: [
    { text: 'Contratos não existem para prever o ' },
    { text: 'improvável', emphasis: true },
    { text: '. Existem para que cada parte saiba exatamente o que fazer quando o ' },
    { text: 'imprevisto', emphasis: true },
    { text: ' chega.' },
  ],
  bullets: [
    'Escopo claro antes de qualquer assinatura',
    'Linguagem que o seu time entende',
    'Resposta direta quando o prazo aperta',
  ],
} as const

export type PracticeArea = {
  id: string
  index: string
  title: string
  teaser: string
  description: string
  topics: string[]
}

export type EditorialPhoto = {
  src: string
  alt: string
  index: string
  label: string
  caption: string
  width: number
  height: number
}

export const practice = {
  eyebrow: 'Atuação',
  title: 'Quatro frentes, uma leitura de negócio.',
  intro:
    'Da rotina societária à negociação de contratos, cada frente é conduzida com o mesmo cuidado: entender o contexto antes de recomendar o caminho.',
  photos: [
    {
      src: '/image.jpg',
      alt: 'Três profissionais reunidos em um escritório analisam documentos diante de um notebook.',
      index: '01',
      label: 'Reunião de trabalho',
      caption: 'Leitura de contrato e alinhamento de escopo',
      width: 1200,
      height: 675,
    },
    {
      src: '/imagem-2.jpeg',
      alt: 'Advogado de óculos fala ao microfone durante uma audiência, com um notebook à sua frente.',
      index: '02',
      label: 'Contencioso',
      caption: 'Preparação de sustentação oral',
      width: 860,
      height: 573,
    },
  ] satisfies EditorialPhoto[],
  areas: [
    {
      id: 'societario',
      index: '01',
      title: 'Direito Societário',
      teaser: 'Acordos de sócios, governança e reorganizações.',
      description:
        'Estruturação e revisão de acordos de sócios, regras de governança e reorganizações societárias. O trabalho começa pela leitura do contexto do negócio e das relações entre sócios antes de qualquer redação.',
      topics: ['Acordos de sócios', 'Governança', 'Reorganizações'],
    },
    {
      id: 'contratos',
      index: '02',
      title: 'Contratos Empresariais',
      teaser: 'Elaboração, revisão e negociação.',
      description:
        'Elaboração, revisão e negociação de contratos comerciais e de prestação de serviços. O objetivo é tornar obrigações, prazos e responsabilidades claros para todas as partes.',
      topics: ['Elaboração', 'Revisão', 'Negociação'],
    },
    {
      id: 'contencioso',
      index: '03',
      title: 'Contencioso Empresarial',
      teaser: 'Estratégia processual e resolução de disputas.',
      description:
        'Estratégia processual e resolução de disputas entre empresas, com atenção ao risco e ao custo de cada etapa. A via judicial ou extrajudicial é definida caso a caso, com metas claras para cada movimento.',
      topics: ['Estratégia processual', 'Resolução de disputas', 'Acompanhamento'],
    },
    {
      id: 'compliance',
      index: '04',
      title: 'Compliance e Governança',
      teaser: 'Políticas, LGPD e integridade.',
      description:
        'Políticas internas, adequação à LGPD e programas de integridade proporcionais ao porte da empresa. Implantação gradual, com documentos e rotinas que o time consegue seguir no dia a dia.',
      topics: ['Políticas internas', 'LGPD', 'Integridade'],
    },
  ] satisfies PracticeArea[],
} as const

export const panorama = {
  eyebrow: 'Panorama · fonte pública',
  title: 'O Judiciário em números.',
  subtitle:
    'Dados do Conselho Nacional de Justiça (relatório Justiça em Números 2026, ano-base 2025) ajudam a dimensionar o custo da falta de prevenção.',
  stats: [
    {
      id: 'tramitacao',
      value: 75.5,
      decimals: 1,
      unit: 'milhões',
      description: 'de processos em tramitação no fim de 2025.',
    },
    {
      id: 'casos-novos',
      value: 40.9,
      decimals: 1,
      unit: 'milhões',
      description: 'de casos novos em 2025, o maior volume da série histórica iniciada em 2009.',
    },
    {
      id: 'congestionamento',
      value: 62.6,
      decimals: 1,
      unit: '%',
      description: 'de taxa de congestionamento.',
    },
  ],
  sourcePrefix: 'Fonte',
  sourceLabel: site.sourceLabel,
} as const

export type MethodStep = {
  index: string
  title: string
  description: string
}

export const method = {
  eyebrow: 'Método',
  title: 'Como trabalhamos.',
  intro:
    'Quatro etapas para organizar o trabalho jurídico antes que ele vire urgência. O mesmo roteiro vale para um contrato pontual ou para uma relação societária inteira.',
  aside: 'Etapas 01 a 04',
  photos: [
    {
      src: '/image-3.jpg',
      alt: 'Duas pessoas de traje social revisam documentos em uma mesa com livros jurídicos, martelo e balança.',
      index: '01',
      label: 'Diagnóstico',
      caption: 'Análise de documentos e contexto',
      width: 1500,
      height: 999,
    },
    {
      src: '/image-4.jpg',
      alt: 'Três pessoas conversam ao redor de uma mesa em uma sala com estantes de livros jurídicos.',
      index: '02',
      label: 'Estruturação',
      caption: 'Alternativas antes da decisão',
      width: 744,
      height: 391,
    },
  ] satisfies EditorialPhoto[],
  steps: [
    {
      index: '01',
      title: 'Diagnóstico',
      description:
        'Entender o contexto e o risco real. Reuniões com quem decide, leitura dos documentos existentes e um retrato claro do que está em jogo.',
    },
    {
      index: '02',
      title: 'Estruturação',
      description:
        'Desenhar a solução jurídica. Alternativas são comparadas pelo risco, pelo prazo e pelo impacto na operação antes da escolha.',
    },
    {
      index: '03',
      title: 'Execução',
      description:
        'Redigir, negociar e formalizar. Minutas, rodadas de negociação e assinatura conduzidas com registro de cada decisão.',
    },
    {
      index: '04',
      title: 'Acompanhamento',
      description:
        'Revisar prazos e ajustar o rumo. O que foi combinado ganha rotina, responsáveis e datas de revisão.',
    },
  ] satisfies MethodStep[],
} as const

export type Partner = {
  id: string
  index: string
  initials: string
  name: string
  role: string
  oab: string
  bio: string
}

export const partners = {
  eyebrow: 'Sócios',
  title: 'Quem responde.',
  intro:
    'Três profissionais fictícios, um para cada frente de atuação. Nomes, inscrições e biografias foram criados para este projeto conceitual.',
  oabNote: 'Inscrições e perfis fictícios · OAB/SP 000.000 (fictícia)',
  people: [
    {
      id: 'helena-vertice',
      index: '01',
      initials: 'HV',
      name: 'Helena Vértice',
      role: 'Sócia-fundadora · Direito Societário',
      oab: 'OAB/SP 000.001 (fictício)',
      bio: 'Sócia-fundadora, dedica-se a acordos de sócios, governança e reorganizações de empresas em crescimento.',
    },
    {
      id: 'rafael-vargas',
      index: '02',
      initials: 'RV',
      name: 'Rafael Vargas',
      role: 'Sócio · Contratos e Contencioso',
      oab: 'OAB/SP 000.002 (fictício)',
      bio: 'Sócio, atua em contratos empresariais e em disputas entre empresas, com atenção à prevenção e à estratégia.',
    },
    {
      id: 'clara-monteiro',
      index: '03',
      initials: 'CM',
      name: 'Clara Monteiro',
      role: 'Advogada sênior · Compliance e Governança',
      oab: 'OAB/SP 000.003 (fictício)',
      bio: 'Advogada sênior, trabalha com políticas internas, adequação à LGPD e programas de integridade para empresas de médio porte.',
    },
  ] satisfies Partner[],
} as const

export type Insight = {
  id: string
  category: string
  title: string
  summary: string
  readingTime: string
  paragraphs: string[]
}

export const insights = {
  eyebrow: 'Leituras',
  title: 'Leituras para decidir com calma.',
  intro: 'Três notas ilustrativas sobre dúvidas comuns no dia a dia jurídico das empresas.',
  badge: 'Conteúdo ilustrativo',
  modalNotice:
    'Conteúdo ilustrativo. Este texto foi escrito para o projeto conceitual e não constitui orientação jurídica.',
  articles: [
    {
      id: 'clausulas-de-saida',
      category: 'Societário',
      title: 'Cláusulas de saída em acordos de sócios',
      summary:
        'O que costuma ser combinado antes de um sócio deixar a sociedade — e por que a previsão contratual evita desgaste.',
      readingTime: '2 min de leitura',
      paragraphs: [
        'Acordos de sócios costumam detalhar entrada, participação e governança, mas deixam para depois as regras de saída. Quando a saída acontece, a falta de critério transforma uma decisão de negócio em uma discussão sobre o valor das quotas e sobre quem pode permanecer na empresa.',
        'Antes de qualquer redação, vale mapear os cenários possíveis: saída voluntária, afastamento por justa causa, incapacidade, falecimento e oferta a terceiros. Para cada um, o acordo pode definir gatilho, forma de cálculo do valor, prazo de pagamento, confidencialidade e não concorrência, sempre com atenção à legislação aplicável e ao contexto real dos sócios.',
      ],
    },
    {
      id: 'revisar-contrato-de-servicos',
      category: 'Contratos',
      title: 'O que revisar antes de assinar um contrato de prestação de serviços',
      summary:
        'Escopo, prazos, responsabilidades e rescisão: os pontos que merecem leitura atenta antes da assinatura.',
      readingTime: '2 min de leitura',
      paragraphs: [
        'Um contrato de prestação de serviços não precisa ser longo para ser claro, mas precisa responder a perguntas básicas: o que será entregue, em quanto tempo, por qual preço e o que acontece se algo sair do previsto. Escopo vago e prazos abertos costumam estar na origem da maioria dos desentendimentos.',
        'Na revisão, vale conferir a relação entre proposta comercial e contrato, as hipóteses de responsabilidade, as condições de pagamento, a propriedade intelectual e as regras de rescisão e renovação. Ajustar esses pontos antes da assinatura costuma ser mais simples do que negociá-los durante um conflito.',
      ],
    },
    {
      id: 'lgpd-em-empresas-pequenas',
      category: 'Compliance',
      title: 'LGPD em empresas pequenas: por onde começar',
      summary:
        'A adequação começa com inventário de dados, finalidades claras e rotinas simples de resposta e descarte.',
      readingTime: '2 min de leitura',
      paragraphs: [
        'A Lei Geral de Proteção de Dados não exige uma estrutura grande: exige clareza sobre quais dados a empresa trata, por quê, onde ficam armazenados e com quem são compartilhados. Em empresas pequenas, esse inventário cabe em uma planilha e em conversas com as áreas que atendem clientes.',
        'A partir dele, vêm os documentos e rotinas essenciais: aviso de privacidade, política interna de acesso, registro de solicitações de titulares e critérios de descarte. O programa pode amadurecer aos poucos, começando pelo que envolve dados sensíveis ou maior risco.',
      ],
    },
  ] satisfies Insight[],
} as const

export type FaqItem = {
  id: string
  question: string
  answer: string
}

export const faq = {
  eyebrow: 'Dúvidas',
  title: 'Dúvidas frequentes.',
  intro: 'Respostas curtas para o que costuma aparecer antes da primeira conversa.',
  note: 'Perguntas e respostas ilustrativas. O projeto é conceitual e os dados são fictícios.',
  items: [
    {
      id: 'primeira-conversa',
      question: 'Como funciona a primeira conversa?',
      answer:
        'É uma conversa inicial de cerca de uma hora com um dos sócios, no escritório ou por vídeo. O objetivo é ouvir o contexto, entender o que está em jogo e combinar quais seriam os próximos passos. Não há compromisso de contratação.',
    },
    {
      id: 'outros-estados',
      question: 'Vocês atendem empresas de outros estados?',
      answer:
        'Sim. Neste projeto conceitual, o atendimento remoto é possível: as reuniões acontecem por vídeo e os documentos são compartilhados em ambiente digital, com o mesmo roteiro de trabalho.',
    },
    {
      id: 'documentos',
      question: 'Quais documentos devo separar antes da reunião?',
      answer:
        'Depende do assunto, mas contrato social, acordo de sócios, contratos em negociação e uma descrição breve do contexto já ajudam a preparar a conversa. Se ainda não houver documentos, a conversa acontece do mesmo jeito.',
    },
    {
      id: 'pessoas-fisicas',
      question: 'O escritório atende pessoas físicas?',
      answer:
        'O foco do escritório são empresas e sócios em suas relações societárias e contratuais. Demandas individuais podem ser conversadas na primeira reunião, mas não são a prioridade da atuação.',
    },
    {
      id: 'honorarios',
      question: 'Como são definidos os honorários?',
      answer:
        'Após o entendimento do escopo, com proposta escrita e nos limites do Código de Ética da OAB. O projeto é conceitual e não traz valores.',
    },
  ] satisfies FaqItem[],
} as const

export const contact = {
  eyebrow: 'Contato',
  title: 'Vamos falar sobre o seu contexto.',
  intro:
    'Conte o que está em jogo. Se preferir, escreva diretamente para o e-mail abaixo ou acompanhe os horários de atendimento.',
  labels: {
    address: 'Endereço',
    email: 'E-mail',
    phone: 'Telefone',
    hours: 'Horário',
    oab: 'Inscrição',
  },
  form: {
    title: 'Solicite um contato',
    description: 'Os campos marcados com * são obrigatórios.',
    fields: {
      name: 'Nome',
      company: 'Empresa',
      email: 'E-mail',
      phone: 'Telefone',
      interest: 'Assunto',
      message: 'Mensagem',
    },
    optional: 'opcional',
    interestPlaceholder: 'Selecione um assunto',
    interestOptions: ['Societário', 'Contratos', 'Contencioso', 'Compliance', 'Outro'],
    placeholders: {
      name: 'Como devemos chamar você',
      company: 'Nome da empresa',
      email: 'voce@empresa.com',
      phone: '(11) 00000-0000',
      message: 'Contexto, prazos e o que você precisa decidir.',
    },
    submit: 'Solicitar contato',
    sending: 'Enviando...',
    successTitle: 'Solicitação registrada.',
    successBody:
      'Nenhum dado saiu do navegador: este é um projeto conceitual. Em um site real, a equipe receberia a mensagem abaixo.',
    resetLabel: 'Enviar outra solicitação',
    microcopy:
      'Enviar esta mensagem não cria relação advogado-cliente. Projeto conceitual — nenhum dado é enviado.',
  },
} as const

export const finalCta = {
  title: 'Antes do próximo contrato, uma conversa.',
  buttonLabel: 'Agendar conversa',
  note: 'Presencial ou por vídeo · Itaim Bibi, São Paulo',
} as const

export const footerContent = {
  tagline: 'Direito empresarial e contratos para empresas em crescimento.',
  brandHeading: 'Escritório',
  navHeading: 'Navegação',
  contactHeading: 'Contato',
  registryHeading: 'Registro',
  registryNote: 'Inscrição fictícia, sem correspondência com sociedade de advogados real.',
  copyright: `© ${new Date().getFullYear()} Vértice & Vargas Advocacia.`,
  credit: site.sourceCredit,
} as const
