export interface Author {
  name: string;
  role: string;
  avatar: string;
  bio: string;
  social?: {
    twitter?: string;
    linkedin?: string;
    instagram?: string;
  };
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: "Web3" | "Criadores" | "Comunidade" | "Estratégia" | "Eventos";
  date: string;
  readTime: string;
  coverImage: string;
  author: Author;
  featured?: boolean;
  tags: string[];
  content: {
    lead: string;
    sections: {
      heading: string;
      body: string[];
      highlight?: string;
      list?: string[];
    }[];
    conclusion: string;
    keyTakeaways?: string[];
  };
}

export const authors: Record<string, Author> = {
  parabuilders: {
    name: "Equipe Parabuilders",
    role: "Editorial & Comunidade",
    avatar: "/logo-nova.png",
    bio: "Conectando marcas, criadores e comunidades no ecossistema Web3 & Tech da América Latina.",
    social: {
      twitter: "https://x.com/parabuilders",
      instagram: "https://instagram.com/parabuildersio",
      linkedin: "https://linkedin.com/company/parabuilders",
    },
  },
};

export const blogPosts: BlogPost[] = [
  {
    slug: "como-marcas-web3-convertem-criadores-em-embaixadores",
    title: "Como Marcas Web3 Convertem Criadores em Embaixadores Reais (e não apenas banners)",
    excerpt:
      "A era do patrocínio passivo acabou. Entenda como marcas globais estão gerando ROI de verdade ao transformar creators em sócios de narrativa.",
    category: "Criadores",
    date: "2026-08-20",
    readTime: "6 min de leitura",
    coverImage: "/imagens/camolese_main.jpg",
    featured: true,
    author: authors.parabuilders,
    tags: ["Creator Economy", "Marketing Web3", "Parcerias", "Branding"],
    content: {
      lead: "Contratar um influenciador para ler um script pré-formatado não move mais ponteiros de conversão. No mercado Web3 e Tech de alta densidade, os usuários compram a convicção, o entendimento técnico e a legitimidade de quem está falando.",
      sections: [
        {
          heading: "1. O Fim da Publicidade Genérica na Web3",
          body: [
            "Durante os ciclos anteriores, bastava estampar uma logo em um post ou pagar por uma thread sem contexto para atrair cliques superficiais. Esse modelo gerava vanity metrics (impressões vazias), mas quase zero retenção de usuários qualificados.",
            "Hoje, o consumidor e o builder exigem profundidade. Quando uma exchange, protocolo DeFi ou ferramenta de infraestrutura busca autoridade, ela precisa de porta-vozes que utilizem o produto, entendam a dor do ecossistema e debatam ideias em alto nível.",
          ],
          highlight:
            "A audiência não confia em marcas anônimas; ela confia em pessoas que colocam a própria reputação em jogo todos os dias.",
        },
        {
          heading: "2. Co-Criação de Valor em Vez de Apenas Briefings Rígidos",
          body: [
            "O maior erro das equipes tradicionais de marketing ao entrar na Web3 é tratar o criador como um canal de mídia programática. Criadores conhecem suas comunidades melhor do que qualquer agência externa.",
            "As parcerias mais bem-sucedidas são aquelas em que a marca define os objetivos estratégicos e dá liberdade criativa para o autor desenhar a melhor forma de comunicar: seja através de tutoriais detalhados, lives de análise prática ou debates sem filtro.",
          ],
          list: [
            "Alinhamento prévio sobre posicionamento e diferenciais técnicos do produto;",
            "Acesso antecipado (early access) a features e equipes de desenvolvimento;",
            "Incentivos alinhados com o sucesso da comunidade a médio e longo prazo.",
          ],
        },
        {
          heading: "3. O Poder dos Side Events e Encontros Físicos",
          body: [
            "Conectar criadores no ambiente digital é apenas metade da equação. O verdadeiro fortalecimento da rede acontece quando o digital transborda para experiências físicas de alto padrão.",
            "Quando criadores, fundadores e investidores compartilham a mesma mesa em side events exclusivos, as conexões orgânicas geram meses de conteúdo espontâneo e parcerias duradouras.",
          ],
        },
      ],
      conclusion:
        "Se sua marca quer relevância duradoura, pare de comprar apenas espaço publicitário. Construa relacionamentos estratégicos com os builders que já lideram as conversas mais importantes do seu nicho.",
      keyTakeaways: [
        "Audiências Web3 valorizam legitimidade e profundidade técnica acima de alcance superficial.",
        "Embaixadores de marca funcionam melhor quando integrados ao desenvolvimento e à cultura do produto.",
        "A combinação de presença digital consistente com side events físicos gera o maior índice de retenção e autoridade.",
      ],
    },
  },
  {
    slug: "o-guia-definitivo-para-organizar-side-events-memoraveis",
    title: "O Guia Definitivo para Organizar Side Events Memoráveis que Realmente Fecham Negócios",
    excerpt:
      "Esqueça coffee breaks sem graça. Descubra os segredos por trás dos eventos da Parabuilders que reúnem as maiores lideranças do mercado.",
    category: "Eventos",
    date: "2026-08-15",
    readTime: "8 min de leitura",
    coverImage: "/imagens/sideevent_main.jpg",
    featured: false,
    author: authors.parabuilders,
    tags: ["Side Events", "Networking", "Produção", "Business"],
    content: {
      lead: "Em semanas de conferências gigantescas, os participantes são bombardeados por centenas de palestras de 15 minutos. Os negócios reais, no entanto, nunca acontecem nas fileiras dos palcos principais: acontecem nas salas fechadas e nos side events bem curados.",
      sections: [
        {
          heading: "1. Curadoria de Convidados: Qualidade > Quantidade",
          body: [
            "Um evento com 50 tomadores de decisão hiperconectados gera 10x mais valor de negócios do que uma festa com 500 pessoas que apenas buscam brindes gratuitos.",
            "A curadoria cirúrgica garante que cada conversa iniciada tenha potencial de investimento, contratação, parceria tecnológica ou integração entre projetos.",
          ],
          highlight:
            "O maior ativo de um side event não é a comida ou o espaço físico: é o calibre das pessoas que estão no mesmo ambiente.",
        },
        {
          heading: "2. Cenografia e Identidade Visual Marcante",
          body: [
            "Um ambiente memorável precisa ter personalidade própria. O uso de iluminação temática, detalhes neobrutalistas, ativações interativas e trilha sonora adequada cria uma atmosfera de energia e produtividade.",
            "Ninguém tira fotos de salões corporativos sem graça. Quando o cenário é visualmente impactante, os próprios convidados tornam-se multiplicadores de alcance orgânico nas redes sociais.",
          ],
        },
        {
          heading: "3. O Follow-up Imediato é Onde o ROI Acontece",
          body: [
            "A maioria dos organizadores comete o erro fatal de encerrar o trabalho assim que as luzes se apagam. O ROI de um evento se materializa nas 48 horas seguintes.",
            "Disponibilizar fotos em alta resolução no dia seguinte, criar canais de conexão direta entre participantes e compartilhar resumos executivos mantém a chama do evento viva e facilita o fechamento de propostas.",
          ],
          list: [
            "Galeria de fotos profissional entregue em tempo recorde;",
            "Apresentação formal de contatos estratégicos iniciados durante o encontro;",
            "Relatório de alcance e engajamento enviado aos patrocinadores.",
          ],
        },
      ],
      conclusion:
        "Side events de elite transformam relacionamentos frios de internet em parcerias comerciais sólidas. É a ponte definitiva entre a intenção e a assinatura de contratos.",
      keyTakeaways: [
        "Foque obsessivamente na curadoria e no perfil dos convidados presentes.",
        "Crie uma atmosfera imersiva que incentive conversas autênticas e compartilhamento espontâneo.",
        "Estruture o fluxo de pós-evento com rapidez para maximizar o fechamento de negócios.",
      ],
    },
  },
  {
    slug: "estrategias-de-conteudo-para-construir-autoridade-digital",
    title: "Estratégias de Conteúdo para Construir Autoridade Digital sem Ficar Escravo do Algoritmo",
    excerpt:
      "Como founders e criadores podem produzir conteúdo perene, técnico e envolvente sem cair na armadilha do cansaço e das métricas de vaidade.",
    category: "Estratégia",
    date: "2026-08-10",
    readTime: "5 min de leitura",
    coverImage: "/imagens/meetup_main.jpg",
    featured: false,
    author: authors.parabuilders,
    tags: ["Autoridade", "Copywriting", "Branding Pessoal", "Growth"],
    content: {
      lead: "Muitos fundadores e especialistas acreditam que construir autoridade exige postar 5 vezes por dia em todas as redes. A verdade é o oposto: autoridade sólida é fruto de pontos de vista claros, documentação de bastidores e posicionamento corajoso.",
      sections: [
        {
          heading: "1. Documente a Jornada em Vez de Dar Aulas Teóricas",
          body: [
            "A internet está saturada de conselhos genéricos copiados de livros antigos. O que as pessoas mais valorizam são dados reais de quem está no campo de batalha construindo produtos e liderando equipes.",
            "Compartilhar erros superados, decisões difíceis de arquitetura, métricas de crescimento e aprendizados com clientes constrói uma barreira intransponível contra concorrentes genéricos.",
          ],
          highlight:
            "Quem documenta a própria realidade não precisa inventar histórias: a verdade com dados é o conteúdo mais magnético que existe.",
        },
        {
          heading: "2. O Princípio dos Conteúdos Pilares (Pillar Content)",
          body: [
            "Em vez de criar peças isoladas todos os dias, produza um conteúdo aprofundado a cada semana — como um artigo de blog robusto, uma pesquisa ou um estudo de caso completo.",
            "A partir desse pilar, você pode desmembrar o material em dezenas de formatos rápidos: carrosséis, cortes para redes sociais, newsletters exclusivas e discussões no X/LinkedIn.",
          ],
        },
      ],
      conclusion:
        "Construir autoridade é uma maratona de consistência inteligente. Priorize profundidade sobre barulho e colha resultados duradouros.",
      keyTakeaways: [
        "A transparência sobre desafios e vitórias reais supera qualquer teoria pronta.",
        "Utilize o método de conteúdos pilares para multiplicar seu alcance com menos esforço.",
        "Seu posicionamento autêntico é seu maior diferencial competitivo.",
      ],
    },
  },
  {
    slug: "o-futuro-das-comunidades-descentralizadas-na-america-latina",
    title: "O Futuro das Comunidades Descentralizadas na América Latina: Desafios e Oportunidades",
    excerpt:
      "O Brasil e a América Latina estão na vanguarda da adoção de tecnologias emergentes. Veja como comunidades fortes estão moldando os próximos unicórnios.",
    category: "Comunidade",
    date: "2026-08-05",
    readTime: "7 min de leitura",
    coverImage: "/imagens/paraafters_main.jpg",
    featured: false,
    author: authors.parabuilders,
    tags: ["Comunidades", "América Latina", "Ecossistema", "Inovação"],
    content: {
      lead: "A América Latina não é apenas um mercado consumidor: é um dos maiores polos mundiais de desenvolvedores talentosos, criadores criativos e comunidades engajadas dispostas a resolver problemas reais do dia a dia.",
      sections: [
        {
          heading: "1. Adoção por Necessidade Real vs. Especulação",
          body: [
            "Enquanto em mercados tradicionais a discussão muitas vezes gira em torno de ativos especulativos, na América Latina a tecnologia descentralizada responde a dores tangíveis: estabilidade financeira, facilidade em remessas internacionais e acesso a crédito global.",
            "Comunidades que orientam seus membros para resolver desafios práticos criam ecossistemas resilientes e de alto impacto econômico.",
          ],
        },
        {
          heading: "2. A Força da Conexão Local com Alcance Global",
          body: [
            "Builders brasileiros hoje lideram iniciativas em protocolos globais sem precisar sair de suas cidades natais. A Parabuilders tem orgulho de servir de ponte para acelerar essa visibilidade internacional.",
          ],
          highlight:
            "A descentralização democratizou o acesso às maiores oportunidades de tecnologia da nossa geração.",
        },
      ],
      conclusion:
        "O futuro do ecossistema latino-americano pertence àqueles que constroem juntos, colaboram abertamente e compartilham conhecimento de ponta.",
      keyTakeaways: [
        "Comunidades sustentáveis são impulsionadas por utilidade real e aprendizado contínuo.",
        "O talento técnico e criativo da região está entre os mais demandados globalmente.",
      ],
    },
  },
  {
    slug: "como-medir-o-verdadeiro-roi-de-eventos-e-ativacoes-de-marca",
    title: "Como Medir o Verdadeiro ROI de Eventos e Ativações de Marca no Mundo Físico",
    excerpt:
      "Métricas que realmente importam: de CAC qualificado a parcerias estratégicas firmadas em ativações imersivas.",
    category: "Web3",
    date: "2026-07-28",
    readTime: "6 min de leitura",
    coverImage: "/imagens/tardezinha_main.jpg",
    featured: false,
    author: authors.parabuilders,
    tags: ["ROI", "Métricas", "Eventos", "Brand Equity"],
    content: {
      lead: "Gastar dezenas de milhares de reais em um evento sem saber exatamente como aferir o retorno é um erro comum em marcas em fase de crescimento. Aprenda como mensurar o impacto direto e indireto de ativações de marca.",
      sections: [
        {
          heading: "1. Métricas Diretas vs. Brand Equity de Longo Prazo",
          body: [
            "O retorno de uma ativação não deve ser medido apenas por leads imediatos na porta do evento. É preciso considerar o pipeline de vendas acelerado, as parcerias estratégicas originadas e a redução do ciclo de vendas.",
            "Um contrato B2B de alto valor fechado em decorrência de um jantar exclusivo paga todo o investimento do semestre.",
          ],
        },
        {
          heading: "2. Engajamento Pós-Evento e Ativação de Comunidade",
          body: [
            "Transformar os participantes em defensores ativos da sua marca através de benefícios exclusivos e acesso contínuo garante valor recorrente para o negócio.",
          ],
        },
      ],
      conclusion:
        "Eventos de sucesso combinam experiências inesquecíveis com métricas claras de negócio.",
      keyTakeaways: [
        "Defina os KPIs do evento antes mesmo de escolher o local.",
        "Acompanhe o ciclo de fechamento de parcerias nos meses seguintes ao encontro.",
      ],
    },
  },
];

export function getAllPosts(): BlogPost[] {
  return blogPosts;
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function getRelatedPosts(currentSlug: string, category?: string, limit = 3): BlogPost[] {
  const others = blogPosts.filter((p) => p.slug !== currentSlug);
  if (category) {
    const sameCat = others.filter((p) => p.category === category);
    if (sameCat.length >= limit) return sameCat.slice(0, limit);
    const rest = others.filter((p) => p.category !== category);
    return [...sameCat, ...rest].slice(0, limit);
  }
  return others.slice(0, limit);
}

export function getAllCategories(): string[] {
  return ["Todos", "Criadores", "Web3", "Eventos", "Comunidade", "Estratégia"];
}
