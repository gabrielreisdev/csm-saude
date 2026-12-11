export const PAGES_CONTENT = {
  // ============================================================================
  // QUEM SOMOS (7 páginas)
  // ============================================================================
  'quem-somos/nossa-historia': {
    sectionKey: 'quem-somos',
    badge: 'Quem Somos • Origem & Evolução',
    title: 'Nossa história',
    subtitle:
      'Nascemos em Salvador/BA para integrar medicina ambulatorial de excelência, ciência de dados e telessaúde contínua em uma jornada humana e acessível.',
    ctaLabel: 'Conhecer nossa governança clínica',
    ctaTo: '/quem-somos/estrutura-e-governanca-clinica',
    heroMetrics: [
      { value: '99,2%', label: 'Resolutividade no 1º contato' },
      { value: 'CREMEB', label: 'Registro nº 18.366 ativo' },
    ],
    blocks: [
      {
        type: 'split-image',
        eyebrow: 'Trajetória CSM Saúde',
        title: 'Da fragmentação do cuidado à plataforma integrada',
        paragraphs: [
          'A CSM Saúde e Tecnologia S/A surgiu da percepção prática de que o paciente enfrentava barreiras desnecessárias entre o surgimento de um sintoma, a realização da consulta, o acompanhamento preventivo e a organização do seu próprio histórico médico.',
          'Em sinergia tecnológica com a CSM Tecnologia e Gestão S/A, estruturamos uma operação própria que combina protocolo médico rigoroso, prontuário eletrônico unificado e o aplicativo O Bom Doutor — atendendo cidadãos, empresas e redes públicas de saúde.',
        ],
        bullets: [
          'Sede em Salvador/BA com atuação digital em todo o Brasil',
          'Responsabilidade técnica médica permanente e auditoria clínica',
          'Arquitetura preparada para atendimento particular, corporativo e SUS',
        ],
        image: '/images/card-acolhimento.webp',
        imageAlt: 'Acolhimento humanizado na CSM Saúde',
      },
      {
        type: 'timeline',
        title: 'Marcos institucionais',
        subtitle: 'Como consolidamos tecnologia, regulação médica e cuidado contínuo.',
        items: [
          {
            id: 'h1',
            title: 'Fundação da CSM Tecnologia e Base Digital',
            badge: 'Infraestrutura',
            time: 'Fase 1 • Engenharia de Saúde',
            description:
              'Desenvolvimento do núcleo tecnológico próprio para prontuário eletrônico unificado, criptografia e telemedicina.',
            status: 'info',
          },
          {
            id: 'h2',
            title: 'Constituição da CSM Saúde e Tecnologia S/A',
            badge: 'CREMEB 18.366',
            time: 'Fase 2 • Operação Assistencial',
            description:
              'Habilitação formal como prestadora de serviços médicos ambulatoriais sob Direção Técnica Médica dedicada.',
            status: 'primary',
          },
          {
            id: 'h3',
            title: 'Lançamento dos Programas PAC, PCS e PMS',
            badge: 'O Bom Doutor',
            time: 'Fase 3 • Saúde 360°',
            description:
              'Integração do Atendimento Clínico, Corpo Saudável e Mente Saudável em uma única jornada digital.',
            status: 'success',
          },
          {
            id: 'h4',
            title: 'Comissão de IA & Telemedicina (Res. CFM 2.454/2026)',
            badge: 'Governança 2026',
            time: 'Fase 4 • IA Supervisionada',
            description:
              'Consolidação da triagem inteligente auditada por médicos e expansão para redes públicas e empresas NR-1.',
            status: 'primary',
          },
        ],
      },
    ],
  },

  'quem-somos/missao-e-valores': {
    sectionKey: 'quem-somos',
    badge: 'Quem Somos • Propósito',
    title: 'Missão e valores',
    subtitle:
      'Colocamos o paciente no centro de cada decisão tecnológica e clínica, unindo precisão científica e acolhimento real.',
    ctaLabel: 'Falar com nossa equipe',
    ctaTo: '/fale-conosco',
    heroMetrics: [
      { value: '100%', label: 'Aprovação médica' },
      { value: '< 10 min', label: 'Meta de triagem' },
    ],
    blocks: [
      {
        type: 'alert',
        variant: 'info',
        title: 'Nosso Propósito',
        description:
          'Transformar a experiência em saúde unindo diagnósticos precisos, acompanhamento contínuo e uma jornada de cuidado integrada — onde a tecnologia aproxima o médico do paciente, sem jamais substituir o olhar humano.',
      },
      {
        type: 'feature-grid',
        title: 'Pilares que orientam nossas decisões',
        columns: 3,
        items: [
          {
            icon: 'HeartHandshake',
            badge: 'Valor 01',
            title: 'Acolhimento real',
            description:
              'Escuta qualificada, linguagem acessível e atenção integral em todas as fases do cuidado.',
            tags: ['Humanização', 'Empatia'],
          },
          {
            icon: 'ShieldCheck',
            badge: 'Valor 02',
            title: 'Ética e sigilo médico',
            description:
              'Sigilo profissional permanente, rastreabilidade de acessos e respeito absoluto à autonomia do paciente.',
            tags: ['CFM', 'LGPD'],
          },
          {
            icon: 'BarChart3',
            badge: 'Valor 03',
            title: 'Decisões baseadas em evidências',
            description:
              'Protocolos clínicos atualizados e monitoramento preventivo orientado por dados confiáveis.',
            tags: ['Protocolos', 'Prevenção'],
          },
          {
            icon: 'Clock3',
            badge: 'Valor 04',
            title: 'Praticidade e acesso ágil',
            description:
              'Eliminamos fricções burocráticas para que o cuidado chegue antes que o risco se agrave.',
            tags: ['Triagem < 10 min', 'Digital'],
          },
          {
            icon: 'Cpu',
            badge: 'Valor 05',
            title: 'Inovação responsável',
            description:
              'Inteligência artificial sempre subordinada à supervisão médica e transparente ao cidadão.',
            tags: ['IA Ética', 'Supervisão'],
          },
          {
            icon: 'Award',
            badge: 'Valor 06',
            title: 'Resolutividade mensurável',
            description:
              'Compromisso com desfechos reais: 99,2% de resolução logo no primeiro contato clínico.',
            tags: ['Qualidade', 'Eficiência'],
          },
        ],
      },
    ],
  },

  'quem-somos/lideranca': {
    sectionKey: 'quem-somos',
    badge: 'Quem Somos • Liderança & Responsabilidade',
    title: 'Liderança',
    subtitle:
      'Direção médica, governança de proteção de dados e liderança tecnológica trabalhando de forma integrada.',
    ctaLabel: 'Ver estrutura e governança clínica',
    ctaTo: '/quem-somos/estrutura-e-governanca-clinica',
    blocks: [
      {
        type: 'leadership',
        title: 'Responsáveis Técnicos e Liderança Institucional',
        members: [
          {
            name: 'Dr. Elias Fernando Miziara',
            role: 'Diretor Técnico Médico',
            credential: 'CRM/BA nº 48.159 • CREMEB nº 18.366',
            bio: 'Responsável técnico pela operação assistencial da CSM Saúde, coordenação dos protocolos clínicos ambulatoriais e supervisão da Comissão de IA e Telemedicina.',
            tags: ['Direção Médica', 'Governança CFM'],
          },
          {
            name: 'Lucas Souza de Azevedo',
            role: 'Encarregado de Proteção de Dados (DPO)',
            credential: 'dpo@csmtec.com.br • LGPD Art. 41',
            bio: 'Lidera a governança de privacidade, auditorias de segurança da informação, atendimento aos direitos dos titulares e interlocução com a ANPD.',
            tags: ['LGPD', 'Segurança & Sigilo'],
          },
          {
            name: 'Comissão de IA e Telemedicina',
            role: 'Colegiado Multidisciplinar Médico',
            credential: 'Resolução CFM nº 2.454/2026',
            bio: 'Comitê subordinado à Direção Técnica Médica responsável por validar modelos de apoio à triagem, mitigar vieses e assegurar transparência clínica.',
            tags: ['IA Supervisionada', 'Auditoria Clínica'],
          },
        ],
      },
    ],
  },

  'quem-somos/estrutura-e-governanca-clinica': {
    sectionKey: 'quem-somos',
    badge: 'Quem Somos • Governança Médica',
    title: 'Estrutura e governança clínica',
    subtitle:
      'Operação assistencial regida por protocolos médicos validados, comissões técnicas e conformidade integral ao Conselho Federal de Medicina.',
    ctaLabel: 'Conhecer nossa qualidade e LGPD',
    ctaTo: '/quem-somos/qualidade-seguranca-e-privacidade',
    heroMetrics: [
      { value: 'CFM', label: 'Res. 2.314/22 & 2.454/26' },
      { value: '20 anos', label: 'Guarda legal do prontuário' },
    ],
    blocks: [
      {
        type: 'feature-grid',
        title: 'Arquitetura de Governança Assistencial',
        columns: 2,
        items: [
          {
            icon: 'Stethoscope',
            badge: 'Autonomia Médica',
            title: 'Decisão clínica 100% humana',
            description:
              'A inteligência artificial atua apenas na organização prévia e apoio informativo. Diagnósticos, prognósticos, prescrições e atestados são exclusivos do médico.',
            tags: ['Art. 14 CFM 2.454/2026', 'Zero diagnóstico autônomo'],
          },
          {
            icon: 'FileCheck',
            badge: 'Assinatura Digital',
            title: 'Receitas e documentos com validade nacional',
            description:
              'Emissão de prescrições, pedidos de exames e atestados em meio eletrônico com assinatura digital qualificada nos termos da Lei nº 14.063/2020.',
            tags: ['Lei nº 14.063/2020', 'ICP-Brasil'],
          },
          {
            icon: 'ShieldCheck',
            badge: 'Teleconsulta Segura',
            title: 'Termo de ciência e limite de urgência',
            description:
              'Transmissão de áudio e vídeo criptografada sem gravação por padrão, com possibilidade de interrupção e encaminhamento presencial a critério médico.',
            tags: ['Res. CFM nº 2.314/2022', 'Criptografia'],
          },
          {
            icon: 'Activity',
            badge: 'Comissão Técnica',
            title: 'Auditoria contínua de protocolos e IA',
            description:
              'Revisão periódica de fluxos clínicos, monitoramento de desfechos e direito irrestrito de recusa do paciente ao uso de apoio por IA.',
            tags: ['Transparência', 'Direito de Recusa'],
          },
        ],
      },
    ],
  },

  'quem-somos/qualidade-seguranca-e-privacidade': {
    sectionKey: 'quem-somos',
    badge: 'Quem Somos • Segurança & LGPD',
    title: 'Qualidade, segurança e privacidade',
    subtitle:
      'Medidas técnicas e administrativas rigorosas alinhadas ao art. 46 da LGPD, normas do CFM e padrões da ANPD.',
    ctaLabel: 'Ler Política de Privacidade completa',
    ctaTo: '/politica-de-privacidade',
    heroMetrics: [
      { value: '98,8%', label: 'Estabilidade sem falhas' },
      { value: '15 dias', label: 'Prazo máximo LGPD' },
    ],
    blocks: [
      {
        type: 'table',
        title: 'Controles de Segurança da Informação e Sigilo',
        columns: [
          { key: 'camada', label: 'Camada de Proteção' },
          { key: 'padrao', label: 'Controle Aplicado na CSM Saúde' },
          { key: 'norma', label: 'Base Normativa' },
        ],
        rows: [
          {
            camada: 'Dados em trânsito e repouso',
            padrao: 'Criptografia ponta a ponta em teleconsultas e bancos de prontuário',
            norma: 'LGPD art. 46 • CFM 2.314/22',
          },
          {
            camada: 'Controle de acesso',
            padrao: 'Perfis por menor privilégio e autenticação em dois fatores (2FA) administrativa',
            norma: 'Sigilo Médico • Art. 154 CP',
          },
          {
            camada: 'Auditoria de prontuário',
            padrao: 'Registro nominal e log auditável de cada visualização e edição clínica',
            norma: 'Lei nº 13.787/2018 • CFM 1.821/07',
          },
          {
            camada: 'Continuidade e backups',
            padrao: 'Segregação de ambientes, gestão de vulnerabilidades e testes periódicos de restauração',
            norma: 'ISO/LGPD Boas Práticas',
          },
          {
            camada: 'Resposta a incidentes',
            padrao: 'Protocolo de comunicação à ANPD e titulares em até 3 dias úteis',
            norma: 'Res. CD/ANPD nº 15/2024',
          },
        ],
      },
    ],
  },

  'quem-somos/grupo-csm': {
    sectionKey: 'quem-somos',
    badge: 'Quem Somos • Ecossistema Corporativo',
    title: 'Grupo CSM',
    subtitle:
      'A união estratégica entre governança médica assistencial e engenharia de software dedicada à saúde.',
    ctaLabel: 'Fale conosco',
    ctaTo: '/fale-conosco',
    blocks: [
      {
        type: 'feature-grid',
        title: 'Empresas que compõem a operação integrada',
        columns: 2,
        items: [
          {
            icon: 'Stethoscope',
            badge: 'Controladora Assistencial',
            title: 'CSM Saúde e Tecnologia S/A',
            description:
              'CNPJ 59.209.792/0001-51 • CREMEB nº 18.366. Responsável pela prestação dos serviços médicos ambulatoriais, coordenação dos programas clínicos e guarda legal dos prontuários.',
            tags: ['Assistência Médica', 'Direção Técnica'],
          },
          {
            icon: 'Layers',
            badge: 'Operadora Tecnológica',
            title: 'CSM Tecnologia e Gestão S/A',
            description:
              'CNPJ 55.196.025/0001-02. Responsável pelo desenvolvimento, hospedagem, segurança da infraestrutura e evolução contínua do aplicativo O Bom Doutor e da Plataforma de Atendimento.',
            tags: ['Engenharia de Software', 'Infraestrutura em Nuvem'],
          },
        ],
      },
      {
        type: 'split-image',
        eyebrow: 'Sede Administrativa',
        title: 'Estrutura física e atendimento híbrido',
        paragraphs: [
          'Com sede no Edifício Empresarial Alto do Parque, na Pituba em Salvador/BA, o Grupo CSM opera de maneira integrada em todo o território nacional combinando telemedicina de alta resolutividade e suporte presencial.',
        ],
        bullets: [
          'Rua Professor Leopoldo Amaral 366, Pavimento 1001, Salas 09 e 10 — Pituba, Salvador/BA',
          'Atendimento a pacientes particulares, empresas, operadoras e municípios',
          'Governança unificada de dados e transparência contratual',
        ],
        image: '/images/background-hero.webp',
        imageAlt: 'Equipe CSM Saúde',
      },
    ],
  },

  'quem-somos/trabalhe-conosco': {
    sectionKey: 'quem-somos',
    badge: 'Quem Somos • Carreiras',
    title: 'Trabalhe conosco',
    subtitle:
      'Construa o futuro da saúde digital ao lado de médicos, cientistas de dados e engenheiros comprometidos com impacto humano.',
    ctaLabel: 'Enviar dúvida pelo Fale Conosco',
    ctaTo: '/fale-conosco',
    blocks: [
      {
        type: 'careers',
        areas: [
          {
            id: 'medicina',
            title: 'Corpo Clínico & Telemedicina',
            roleType: 'Médicos Generalistas e Especialistas',
            location: 'Remoto / Salvador-BA',
            description:
              'Atuação em triagem avançada, Atendimento Clínico, Corpo Saudável e acompanhamento longitudinal com apoio de prontuário unificado.',
          },
          {
            id: 'saude-mental',
            title: 'Programa Mente Saudável',
            roleType: 'Psicólogos e Psiquiatras',
            location: 'Remoto / Híbrido',
            description:
              'Acolhimento emocional em programas individuais e corporativos alinhados às melhores práticas de saúde mental e NR-1.',
          },
          {
            id: 'tecnologia',
            title: 'Engenharia, Produto & IA Clínica',
            roleType: 'Desenvolvedores Vue/Node, Dados e QA',
            location: 'Híbrido / Salvador-BA',
            description:
              'Evolução da plataforma O Bom Doutor, interoperabilidade em saúde (CNS/SUS) e governança de dados LGPD.',
          },
        ],
      },
    ],
  },

  // ============================================================================
  // PROGRAMAS (6 páginas)
  // ============================================================================
  programas: {
    sectionKey: 'programas',
    badge: 'Programas • Ecossistema Completo',
    title: 'Visão geral dos programas',
    subtitle:
      'Um sistema integrado com três soluções clínicas em saúde, potencializado pela plataforma O Bom Doutor e por resultados auditados.',
    ctaLabel: 'Solicitar demonstração',
    ctaTo: '/fale-conosco',
    heroMetrics: [
      { value: '3', label: 'Programas integrados' },
      { value: '99,2%', label: 'Resolutividade clínica' },
    ],
    blocks: [
      {
        type: 'program-overview',
      },
    ],
  },

  'programas/atendimento-clinico': {
    sectionKey: 'programas',
    badge: 'Programas • PAC',
    title: 'Programa de Atendimento Clínico',
    subtitle:
      'Prevenção, diagnóstico precoce e cuidado personalizado com plano individual para elevar a qualidade de vida.',
    ctaLabel: 'Quero contratar ou saber mais',
    ctaTo: '/fale-conosco',
    heroMetrics: [
      { value: '< 10 min', label: 'Triagem digital' },
      { value: '99,2%', label: 'Resolutividade no 1º contato' },
    ],
    blocks: [
      {
        type: 'split-image',
        eyebrow: 'PAC — Cuidado Ambulatorial Contínuo',
        title: 'Consultas resolutivas e plano individual de saúde',
        paragraphs: [
          'O Programa de Atendimento Clínico (PAC) foi desenhado para ir além do atendimento pontual de pronto-socorro. Por meio de triagem estruturada e consultas por telemedicina ou presenciais, cada paciente recebe um plano preventivo personalizado.',
          'Todo o histórico clínico, exames solicitados e prescrições ficam centralizados no Prontuário Unificado, garantindo continuidade real entre diferentes encontros médicos.',
        ],
        bullets: [
          'Coleta inteligente de sintomas antes da consulta médica',
          'Emissão digital de prescrições, atestados e guias de exames',
          'Rastreamento preventivo por faixa etária e perfil de risco',
        ],
        image: '/images/background-pac.webp',
        imageAlt: 'Programa de Atendimento Clínico',
      },
      {
        type: 'feature-grid',
        title: 'Como o PAC atua na prática',
        columns: 3,
        items: [
          {
            icon: 'QrCode',
            badge: 'Etapa 1',
            title: 'Acesso imediato',
            description: 'Triagem digital rápida sem filas, direcionando prioridades clínicas com segurança.',
            tags: ['Agilidade'],
          },
          {
            icon: 'Stethoscope',
            badge: 'Etapa 2',
            title: 'Consulta profunda',
            description: 'O médico já inicia o atendimento conhecendo suas queixas e histórico anterior.',
            tags: ['Resolutividade'],
          },
          {
            icon: 'FolderHeart',
            badge: 'Etapa 3',
            title: 'Seguimento pós-consulta',
            description: 'Monitoramento de exames e evolução clínica para evitar agravamentos evitáveis.',
            tags: ['Continuidade'],
          },
        ],
      },
    ],
  },

  'programas/corpo-saudavel': {
    sectionKey: 'programas',
    badge: 'Programas • PCS',
    title: 'Programa Corpo Saudável',
    subtitle:
      'Promoção ativa da saúde física, controle de peso, acompanhamento metabólico e prevenção de condições crônicas.',
    ctaLabel: 'Conhecer modelos para empresas e redes',
    ctaTo: '/para-empresas/programas-para-colaboradores',
    heroMetrics: [
      { value: '360°', label: 'Acompanhamento metabólico' },
      { value: 'IoT', label: 'Integração com balanças e apps' },
    ],
    blocks: [
      {
        type: 'split-image',
        eyebrow: 'PCS — Saúde Física & Prevenção de Crônicos',
        title: 'Hábitos sustentáveis guiados por indicadores reais',
        paragraphs: [
          'O Programa Corpo Saudável promove saúde e bem-estar por meio de cuidado preventivo personalizado, auxiliando o paciente a controlar fatores de risco como hipertensão, diabetes, dislipidemia e excesso de peso.',
          'Quando autorizado pelo usuário, o programa integra medições de balanças, aparelhos de bioimpedância e monitores de atividade física para enriquecer o acompanhamento clínico.',
        ],
        bullets: [
          'Acompanhamento de peso, IMC, circunferências e massa magra',
          'Monitoramento de pressão arterial, glicemia capilar e sono',
          'Metas graduais de alimentação e atividade física com apoio profissional',
        ],
        image: '/images/background-pcs.webp',
        imageAlt: 'Programa Corpo Saudável',
      },
    ],
  },

  'programas/mente-saudavel': {
    sectionKey: 'programas',
    badge: 'Programas • PMS',
    title: 'Programa Mente Saudável',
    subtitle:
      'Equilíbrio emocional, prevenção ao esgotamento e estratégias práticas para os desafios do dia a dia.',
    ctaLabel: 'Ver Saúde Mental e NR-1 para empresas',
    ctaTo: '/para-empresas/saude-mental-e-nr-1',
    heroMetrics: [
      { value: '100%', label: 'Sigilo profissional' },
      { value: 'NR-1', label: 'Alinhado a riscos psicossociais' },
    ],
    blocks: [
      {
        type: 'split-image',
        eyebrow: 'PMS — Saúde Emocional Contínua',
        title: 'Acolhimento sigiloso e estruturado para mente em equilíbrio',
        paragraphs: [
          'O Programa Mente Saudável oferece acompanhamento individualizado para fortalecer o equilíbrio emocional, prevenir quadros de ansiedade e burnout e incentivar rotinas saudáveis de sono e bem-estar.',
          'Em contratos corporativos, o colaborador conta com sigilo profissional absoluto: a empresa nunca recebe informações individuais, apenas indicadores populacionais anonimizados.',
        ],
        bullets: [
          'Acesso digital discreto sem barreiras de deslocamento',
          'Estratégias práticas para manejo de estresse e rotina',
          'Integração responsável com o Programa Corpo Saudável e Atendimento Clínico',
        ],
        image: '/images/background-pms.webp',
        imageAlt: 'Programa Mente Saudável',
      },
    ],
  },

  'programas/plataforma-o-bom-doutor': {
    sectionKey: 'programas',
    badge: 'Programas • Tecnologia Própria',
    title: 'Plataforma O Bom Doutor',
    subtitle:
      'Seu assistente médico pessoal em uma plataforma unificada para pacientes, profissionais de saúde e gestores.',
    ctaLabel: 'Baixar o aplicativo',
    ctaTo: '/para-voce/baixe-o-aplicativo',
    darkHero: true,
    heroMetrics: [
      { value: '98,8%', label: 'Estabilidade técnica' },
      { value: '100%', label: 'Aprovação médica' },
    ],
    blocks: [
      {
        type: 'app-download',
      },
    ],
  },

  'programas/resultados-e-evidencias': {
    sectionKey: 'programas',
    badge: 'Programas • Indicadores & Evidências',
    title: 'Resultados e evidências',
    subtitle:
      'Métricas assistenciais e técnicas que comprovam a resolutividade, a aprovação dos pacientes e a confiabilidade da CSM Saúde.',
    ctaLabel: 'Solicitar estudo técnico ou proposta',
    ctaTo: '/fale-conosco',
    blocks: [
      {
        type: 'stats',
        items: [
          {
            label: 'Aprovação na experiência médica completa',
            value: '100%',
            trend: 'Satisfação total',
            trendDirection: 'up',
            progress: 100,
            caption: 'Avaliação positiva em toda a jornada assistencial.',
          },
          {
            label: 'Resolutividade no 1º contato',
            value: '99,2%',
            trend: 'Alta eficiência',
            trendDirection: 'up',
            progress: 99,
            caption: 'Casos resolvidos sem necessidade de retorno imediato.',
          },
          {
            label: 'Estabilidade técnica da plataforma',
            value: '98,8%',
            trend: 'Zero fricção',
            trendDirection: 'up',
            progress: 99,
            caption: 'Consultas concluídas sem dificuldades técnicas de acesso.',
          },
          {
            label: 'Nota máxima em recomendação',
            value: '75%',
            trend: 'NPS Top Score',
            trendDirection: 'up',
            progress: 75,
            caption: 'Pacientes que deram nota máxima ao recomendar o serviço.',
          },
        ],
      },
      {
        type: 'charts',
      },
    ],
  },

  // ============================================================================
  // PARA GESTÃO PÚBLICA (4 páginas + 1 dedicada PropostaView)
  // ============================================================================
  'para-gestao-publica/atencao-primaria': {
    sectionKey: 'gestao-publica',
    badge: 'Para Gestão Pública • SUS & Atenção Primária',
    title: 'Atenção primária conectada',
    subtitle:
      'Reduza filas na rede municipal, amplie o acesso médico na atenção básica e integre dados ao Cartão Nacional de Saúde (CNS).',
    ctaLabel: 'Solicite uma proposta para seu município',
    ctaTo: '/para-gestao-publica/solicite-uma-proposta',
    darkHero: true,
    heroMetrics: [
      { value: '< 10 min', label: 'Classificação e triagem' },
      { value: '99,2%', label: 'Resolutividade ambulatorial' },
    ],
    blocks: [
      {
        type: 'split-image',
        eyebrow: 'Fortalecimento da Rede Básica',
        title: 'Desafogue UBSs e UPA com triagem digital e telemedicina',
        paragraphs: [
          'A CSM Saúde apoia secretarias municipais e estaduais de saúde na ampliação da capacidade resolutiva da Atenção Primária à Saúde (APS), evitando que demandas ambulatoriais de baixa complexidade superlotem prontos-atendimentos.',
          'Nossos fluxos já contemplam o registro obrigatório do Cartão Nacional de Saúde (CNS), exportação de produção aos sistemas oficiais do SUS e suporte à notificação compulsória de agravos.',
        ],
        bullets: [
          'Registro completo vinculado ao CNS do cidadão',
          'Prescrições eletrônicas e solicitações de exames padronizadas',
          'Encaminhamento coordenado para a rede presencial quando indicado',
        ],
        image: '/images/senior-woman-using-phone.webp',
        imageAlt: 'Cidadã utilizando telemedicina na atenção primária',
      },
    ],
  },

  'para-gestao-publica/programas-para-a-rede': {
    sectionKey: 'gestao-publica',
    badge: 'Para Gestão Pública • Rede Assistencial',
    title: 'Programas para a rede',
    subtitle:
      'Implantação modular dos programas Atendimento Clínico, Corpo Saudável e Mente Saudável adaptados às necessidades epidemiológicas do território.',
    ctaLabel: 'Solicitar desenho técnico',
    ctaTo: '/para-gestao-publica/solicite-uma-proposta',
    blocks: [
      {
        type: 'table',
        title: 'Aplicação dos Programas na Rede Pública',
        columns: [
          { key: 'programa', label: 'Programa CSM' },
          { key: 'foco', label: 'Foco na Rede Pública' },
          { key: 'impacto', label: 'Benefício para a Gestão' },
        ],
        rows: [
          {
            programa: 'Atendimento Clínico (PAC)',
            foco: 'Demanda espontânea ambulatorial e triagem rápida',
            impacto: 'Redução de filas presenciais e 99,2% de resolutividade inicial',
          },
          {
            programa: 'Corpo Saudável (PCS)',
            foco: 'Linha de cuidado de hipertensos, diabéticos e obesidade',
            impacto: 'Prevenção de internações por condições sensíveis à APS',
          },
          {
            programa: 'Mente Saudável (PMS)',
            foco: 'Acolhimento psicossocial e apoio à rede RAPS',
            impacto: 'Acesso rápido e redução de absenteísmo e agravamentos',
          },
          {
            programa: 'Plataforma O Bom Doutor',
            foco: 'Prontuário unificado, CNS e vigilância epidemiológica',
            impacto: 'Painéis populacionais anonimizados para planejamento sanitário',
          },
        ],
      },
    ],
  },

  'para-gestao-publica/modelos-de-contratacao': {
    sectionKey: 'gestao-publica',
    badge: 'Para Gestão Pública • Contratação Pública',
    title: 'Modelos de contratação',
    subtitle:
      'Formatos juridicamente estruturados para municípios, consórcios intermunicipais, estados e organizações sociais de saúde.',
    ctaLabel: 'Solicitar termo de referência modelo',
    ctaTo: '/para-gestao-publica/solicite-uma-proposta',
    blocks: [
      {
        type: 'feature-grid',
        title: 'Modalidades disponíveis para o setor público',
        columns: 2,
        items: [
          {
            icon: 'FileCheck',
            badge: 'Lei nº 14.133/2021',
            title: 'Licitação e Pregão Eletrônico',
            description:
              'Fornecimento de especificação técnica completa, matriz de SLAs (98,8% de disponibilidade) e métricas auditáveis de atendimento.',
            tags: ['Nova Lei de Licitações', 'Transparência'],
          },
          {
            icon: 'Network',
            badge: 'Escala Regional',
            title: 'Consórcios Intermunicipais de Saúde',
            description:
              'Implantação compartilhada para múltiplos municípios com rateio proporcional por população coberta ou volume de teleconsultas.',
            tags: ['Consórcios', 'Economia de Escala'],
          },
          {
            icon: 'Award',
            badge: 'Validação Rápida',
            title: 'Projetos Piloto e Provas de Conceito',
            description:
              'Estruturação de piloto territorial controlado por 60 a 90 dias com mensuração de fila, satisfação e resolutividade.',
            tags: ['Piloto Controlado', 'KPIs Reais'],
          },
          {
            icon: 'ShieldCheck',
            badge: 'Conformidade Total',
            title: 'Adesão LGPD e Segurança SUS',
            description:
              'Armazenamento preferencial em território nacional, proteção do CNS e relatórios de produção compatíveis com o gestor público.',
            tags: ['LGPD', 'ANPD'],
          },
        ],
      },
    ],
  },

  'para-gestao-publica/casos-e-pilotos': {
    sectionKey: 'gestao-publica',
    badge: 'Para Gestão Pública • Implantação & Resultados',
    title: 'Casos e pilotos',
    subtitle:
      'Como estruturamos implantações ágeis em redes municipais e regionais com foco em desfecho clínico mensurável.',
    ctaLabel: 'Propor piloto em meu município',
    ctaTo: '/para-gestao-publica/solicite-uma-proposta',
    blocks: [
      {
        type: 'timeline',
        title: 'Roteiro padrão de implantação de um Piloto Municipal (30 dias)',
        items: [
          {
            id: 'p1',
            title: 'Diagnóstico da demanda e parametrização territorial',
            badge: 'Semana 1',
            time: 'Dias 1 a 7',
            description:
              'Mapeamento das unidades básicas prioritárias, perfil epidemiológico e integração de fluxos com a Secretaria de Saúde.',
            status: 'info',
          },
          {
            id: 'p2',
            title: 'Configuração do ambiente e capacitação da rede',
            badge: 'Semana 2',
            time: 'Dias 8 a 15',
            description:
              'Habilitação do aplicativo O Bom Doutor, materiais de orientação aos cidadãos e treinamento das equipes locais.',
            status: 'primary',
          },
          {
            id: 'p3',
            title: 'Operação assistida com triagem < 10 min',
            badge: 'Semana 3-4',
            time: 'Dias 16 a 30',
            description:
              'Início dos atendimentos com acompanhamento diário de estabilidade técnica (98,8%) e resolutividade clínica.',
            status: 'success',
          },
          {
            id: 'p4',
            title: 'Entrega do relatório executivo de impacto',
            badge: 'Conclusão',
            time: 'Pós-30 dias',
            description:
              'Apresentação dos indicadores agregados de acesso, economia de encaminhamentos e satisfação da população.',
            status: 'primary',
          },
        ],
      },
    ],
  },

  // ============================================================================
  // PARA EMPRESAS (3 páginas + 1 dedicada PropostaView)
  // ============================================================================
  'para-empresas/saude-do-trabalhador': {
    sectionKey: 'empresas',
    badge: 'Para Empresas • Saúde Corporativa',
    title: 'Saúde do trabalhador',
    subtitle:
      'Reduza o absenteísmo e cuide da sua equipe com atendimento médico rápido, preventivo e integrado no celular do colaborador.',
    ctaLabel: 'Solicitar proposta empresarial',
    ctaTo: '/para-empresas/solicite-uma-proposta',
    heroMetrics: [
      { value: '< 10 min', label: 'Acesso do colaborador' },
      { value: '99,2%', label: 'Resolução sem sair do trabalho' },
    ],
    blocks: [
      {
        type: 'split-image',
        eyebrow: 'Eficiência & Cuidado para Pessoas',
        title: 'Menos tempo em prontos-socorros, mais saúde e engajamento',
        paragraphs: [
          'Quando um colaborador precisa sair do expediente por horas para uma queixa clínica simples, toda a operação perde previsibilidade e o trabalhador perde qualidade de vida.',
          'Com a CSM Saúde e o aplicativo O Bom Doutor, a equipe tem acesso a triagem digital em menos de 10 minutos, consulta médica humanizada e emissão de receitas ou atestados digitais válidos nacionalmente.',
        ],
        bullets: [
          'Adesão voluntária sem gerar exposição trabalhista',
          'Relatórios gerenciais agregados apenas para grupos >= 20 colaboradores',
          'Sigilo absoluto: o RH nunca acessa prontuários ou diagnósticos individuais',
        ],
        image: '/images/card-decisoes.webp',
        imageAlt: 'Colaboradora utilizando acompanhamento de saúde digital',
      },
    ],
  },

  'para-empresas/saude-mental-e-nr-1': {
    sectionKey: 'empresas',
    badge: 'Para Empresas • Conformidade NR-1',
    title: 'Saúde mental e NR-1',
    subtitle:
      'Atenda às exigências de gestão de riscos psicossociais da NR-1 unindo o Programa Mente Saudável e sigilo médico rigoroso.',
    ctaLabel: 'Solicitar plano NR-1 para sua empresa',
    ctaTo: '/para-empresas/solicite-uma-proposta',
    blocks: [
      {
        type: 'alert',
        variant: 'info',
        title: 'Conformidade NR-1 + LGPD sem risco jurídico',
        description:
          'Pela nossa Política de Privacidade (Seção 10), a empresa contratante recebe exclusivamente relatórios populacionais agregados e anonimizados (nunca segmentados com menos de 20 participantes), garantindo adesão voluntária e sigilo médico inviolável.',
      },
      {
        type: 'table',
        title: 'Como a CSM Saúde apoia o cumprimento da NR-1',
        columns: [
          { key: 'pilar', label: 'Exigência NR-1 / Psicossocial' },
          { key: 'entrega', label: 'Solução CSM Saúde' },
          { key: 'garantia', label: 'Garantia Ética e Legal' },
        ],
        rows: [
          {
            pilar: 'Acolhimento preventivo contínuo',
            entrega: 'Programa Mente Saudável disponível via app O Bom Doutor',
            garantia: 'Adesão facultativa, sem impacto na relação de trabalho',
          },
          {
            pilar: 'Mapeamento populacional de riscos',
            entrega: 'Indicadores macro anonimizados de bem-estar, sono e estresse',
            garantia: 'Recorte mínimo de 20 participantes (art. 12 LGPD)',
          },
          {
            pilar: 'Acompanhamento de casos críticos',
            entrega: 'Direcionamento clínico integrado ao Atendimento Clínico (PAC)',
            garantia: 'Prontuário protegido sob guarda de 20 anos pela CSM Saúde',
          },
        ],
      },
    ],
  },

  'para-empresas/programas-para-colaboradores': {
    sectionKey: 'empresas',
    badge: 'Para Empresas • Portfólio B2B',
    title: 'Programas para colaboradores',
    subtitle:
      'Combine Atendimento Clínico, Corpo Saudável e Mente Saudável em um benefício de saúde integral que seus times realmente utilizam.',
    ctaLabel: 'Simular proposta por nº de colaboradores',
    ctaTo: '/para-empresas/solicite-uma-proposta',
    blocks: [
      {
        type: 'feature-grid',
        title: 'Três frentes de cuidado para sua empresa',
        columns: 3,
        items: [
          {
            icon: 'Stethoscope',
            badge: 'Pronto Atendimento Digital',
            title: 'Atendimento Clínico',
            description:
              'Triagem rápida e teleconsultas resolutivas para evitar agravamentos e deslocamentos desnecessários.',
            tags: ['99,2% resolutivo', 'Receita digital'],
          },
          {
            icon: 'HeartPulse',
            badge: 'Prevenção de Crônicos',
            title: 'Corpo Saudável',
            description:
              'Apoio à redução de sinistralidade do plano de saúde com controle de peso, pressão arterial e hábitos.',
            tags: ['Redução de sinistro', 'Qualidade de vida'],
          },
          {
            icon: 'Brain',
            badge: 'Equilíbrio & NR-1',
            title: 'Mente Saudável',
            description:
              'Cuidado contínuo com a saúde emocional, prevenindo afastamentos por estresse, ansiedade e esgotamento.',
            tags: ['NR-1', 'Sigilo 100%'],
          },
        ],
      },
    ],
  },

  // ============================================================================
  // PARA VOCÊ (2 páginas + FaqView + SuporteView)
  // ============================================================================
  'para-voce/como-ser-atendido': {
    sectionKey: 'voce',
    badge: 'Para Você • Passo a Passo',
    title: 'Como ser atendido',
    subtitle:
      'Em quatro passos simples você realiza sua triagem, conversa com um médico preparado e acompanha tudo pelo celular.',
    ctaLabel: 'Baixar o app O Bom Doutor',
    ctaTo: '/para-voce/baixe-o-aplicativo',
    heroMetrics: [
      { value: '< 10 min', label: 'Tempo de triagem' },
      { value: '100%', label: 'Aprovação na jornada' },
    ],
    blocks: [
      {
        type: 'timeline',
        title: 'Sua jornada de atendimento do início ao cuidado contínuo',
        items: [
          {
            id: 'v1',
            title: '1. Acesse o aplicativo O Bom Doutor ou portal indicado',
            badge: 'Acesso',
            time: 'Passo 01',
            description:
              'Entre com seu cadastro particular, convênio, benefício empresarial ou programa da sua cidade.',
            status: 'info',
          },
          {
            id: 'v2',
            title: '2. Responda à triagem digital (< 10 minutos)',
            badge: 'Triagem Inteligente',
            time: 'Passo 02',
            description:
              'Conte seus sintomas de forma intuitiva. Você pode optar por não usar apoio de IA e seguir atendimento exclusivamente humano a qualquer momento.',
            status: 'primary',
          },
          {
            id: 'v3',
            title: '3. Realize sua consulta médica criptografada',
            badge: 'Teleconsulta CFM',
            time: 'Passo 03',
            description:
              'Converse por vídeo em ambiente seguro e criptografado (sem gravação por padrão) com um médico que já conhece seu contexto clínico.',
            status: 'success',
          },
          {
            id: 'v4',
            title: '4. Receba prescrições digitais e acompanhamento',
            badge: 'Cuidado Contínuo',
            time: 'Passo 04',
            description:
              'Suas receitas, pedidos de exames e orientações ficam salvos no seu prontuário unificado para você e sua equipe médica.',
            status: 'primary',
          },
        ],
      },
      {
        type: 'alert',
        variant: 'warning',
        title: 'Atenção para casos de urgência e emergência',
        description:
          'A plataforma não se destina a urgências e emergências médicas. Em situações graves, procure imediatamente o pronto-socorro mais próximo ou acione o SAMU pelo telefone 192.',
      },
    ],
  },

  'para-voce/baixe-o-aplicativo': {
    sectionKey: 'voce',
    badge: 'Para Você • App O Bom Doutor',
    title: 'Baixe o aplicativo',
    subtitle:
      'Leve consultas, prontuário unificado e os programas Atendimento Clínico, Corpo Saudável e Mente Saudável no seu bolso.',
    ctaLabel: 'Precisa de ajuda com o app?',
    ctaTo: '/para-voce/suporte-ao-aplicativo',
    blocks: [
      {
        type: 'app-download',
      },
    ],
  },
}
