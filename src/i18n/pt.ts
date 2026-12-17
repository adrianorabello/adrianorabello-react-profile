import type { Dictionary } from "./en";

export const pt: Dictionary = {
  meta: {
    title: "Adriano Rabello · Engenheiro de Software Full Stack Sênior",
  },
  nav: {
    about: "Sobre",
    experience: "Experiência",
    skills: "Competências",
    projects: "Projetos",
    education: "Formação",
    contact: "Contato",
    language: "Idioma",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
  },
  hero: {
    greeting: "Olá, eu sou",
    role: "Engenheiro de Software Full Stack Sênior",
    tagline:
      "Projeto e desenvolvo sistemas reativos e escaláveis para o setor financeiro, de streams de eventos com Kafka e serviços Spring Boot até front-ends em Angular.",
    current: "Atualmente na Randstad Digital · Alemanha",
    downloadCv: "Baixar currículo",
    contact: "Entrar em contato",
    photoAlt: "Foto de Adriano Rabello",
    stats: [
      { value: "8+", label: "anos de experiência" },
      { value: "1M+", label: "transações por dia em plataformas que desenvolvi" },
      { value: "Finanças", label: "e experiência no setor público" },
    ],
  },
  about: {
    title: "Sobre mim",
    paragraphs: [
      "Sou um engenheiro de software sênior brasileiro com **mais de 8 anos de experiência** no desenvolvimento de sistemas corporativos para instituições financeiras e para o setor público. Hoje trabalho na **Randstad Digital Alemanha** em uma plataforma financeira de grande escala, desenvolvendo serviços reativos e orientados a eventos com Spring Boot, Kafka, MongoDB e Azure.",
      "Sou apaixonado por **arquitetura de software**, código limpo e liderança técnica. Aplico Domain-Driven Design, padrões arquiteturais consolidados e práticas ágeis para transformar requisitos complexos em sistemas escaláveis, fáceis de manter e de evoluir.",
      "Estou concluindo um **MBA em Engenharia de Software** na FIAP, mantendo meus conhecimentos em arquitetura, cloud e DevOps sempre atualizados para continuar entregando valor real por meio de software de qualidade.",
    ],
    highlights: [
      {
        title: "Arquitetura limpa",
        description: "DDD, SOLID e código limpo como prática diária.",
      },
      {
        title: "Sistemas escaláveis",
        description: "Serviços reativos e orientados a eventos para alta carga.",
      },
      {
        title: "Liderança técnica",
        description: "Mentoria de engenheiros e elevação do padrão de qualidade.",
      },
      {
        title: "Entrega ágil",
        description: "Times Scrum entregando em iterações curtas e confiáveis.",
      },
    ],
  },
  experience: {
    title: "Experiência profissional",
    current: "Atual",
    jobs: [
      {
        role: "Engenheiro Full Stack Sênior",
        company: "Randstad Digital",
        location: "Alemanha",
        period: "out. 2025 – atual",
        summary:
          "Integrante de um time internacional de engenharia que desenvolve uma plataforma crítica e de grande escala para um cliente do setor financeiro, projetada para crescer junto com o volume de transações.",
        bullets: [
          "Projeto e desenvolvimento de serviços back-end reativos e não bloqueantes com Spring Boot (Project Reactor) e Java 21, preparados para manter a performance sob carga alta e variável.",
          "Desenvolvimento de integrações orientadas a eventos com Apache Kafka, garantindo consistência de dados entre serviços distribuídos.",
          "Modelagem e otimização de bases MongoDB para alto volume de leitura e escrita.",
          "Desenvolvimento de interfaces modernas e responsivas com Angular 21.",
          "Implantação e operação de aplicações cloud-native no Microsoft Azure.",
          "Atuação em Scrum com um time distribuído: sprint planning, refinamento de backlog, code reviews e entrega contínua.",
        ],
      },
      {
        role: "Engenheiro de Software Sênior",
        company: "Capgemini",
        location: "",
        period: "2022 – 2025",
        summary:
          "Entrega de programas de transformação digital para grandes instituições financeiras, da arquitetura à produção.",
        bullets: [
          "Projeto e implantação de arquiteturas de microsserviços escaláveis com Spring Boot e Angular na AWS.",
          "Desenvolvimento de integrações orientadas a eventos para operações bancárias com milhões de transações por dia.",
          "Implantação de pipelines de CI/CD e padrões de engenharia que tornaram as entregas mais rápidas e os sistemas mais confiáveis.",
          "Mentoria de desenvolvedores por meio de code reviews, pair programming e orientação técnica.",
        ],
      },
      {
        role: "Consultor de Software",
        company: "Autônomo",
        location: "",
        period: "2020 – 2022",
        summary:
          "Consultor independente desenvolvendo soluções de software sob medida para clientes dos setores público e privado.",
        bullets: [
          "Responsável por produtos do levantamento de requisitos até a produção: arquitetura, implementação e entrega.",
          "Desenvolvimento de aplicações web e APIs de alta performance com Java, Spring Boot e Angular.",
          "Automação de build e deploy com Docker e pipelines de CI/CD.",
          "Consultoria em arquitetura, qualidade de código e escalabilidade.",
        ],
      },
      {
        role: "Desenvolvedor de Software",
        company: "Corpo de Bombeiros Militar",
        location: "",
        period: "2017 – 2020",
        summary:
          "Desenvolvimento de sistemas internos críticos de apoio às operações de atendimento a emergências.",
        bullets: [
          "Desenvolvimento de sistemas internos com Java e Spring MVC que reduziram o tempo de resposta operacional e melhoraram a integridade dos dados.",
          "Modernização de sistemas legados em um time multidisciplinar.",
          "Entrega de funcionalidades corporativas seguras e de fácil manutenção para a operação diária.",
        ],
      },
    ],
  },
  skills: {
    title: "Competências",
    groups: {
      backend: "Back-end",
      frontend: "Front-end",
      data: "Dados e mensageria",
      cloud: "Cloud e DevOps",
      ai: "Desenvolvimento com IA",
      practices: "Arquitetura e métodos",
    },
    softTitle: "Habilidades comportamentais",
    soft: [
      "Liderança",
      "Mentoria de equipes",
      "Comunicação",
      "Resolução de problemas",
      "Adaptabilidade",
    ],
  },
  projects: {
    title: "Projetos em destaque",
    items: [
      {
        title: "Alpha Nutri App",
        description:
          "Projeto de conclusão do MBA que conecta nutricionistas a fornecedores de refeições saudáveis. Uma plataforma completa de comunicação, planejamento de refeições e gestão de pedidos, com atualizações em tempo real e recomendações personalizadas.",
      },
      {
        title: "Plataforma Digital de Autopeças",
        description:
          "Transformação digital de uma grande varejista de autopeças: uma plataforma de e-commerce moderna com gestão de estoque, rastreamento de pedidos em tempo real e pagamentos integrados, que aumentou as vendas online em 40%.",
      },
      {
        title: "Plataforma Financeira na Capgemini",
        description:
          "Plataforma de microsserviços escalável que integra operações bancárias complexas. Arquitetura orientada a eventos processando milhões de transações por dia, com alta disponibilidade e conformidade de segurança.",
      },
    ],
  },
  education: {
    title: "Formação acadêmica",
    inProgress: "Em andamento",
    items: [
      {
        degree: "MBA em Engenharia de Software",
        institution: "FIAP",
        period: "Em andamento",
        description:
          "Estudos avançados em arquitetura de software, DevOps, computação em nuvem e sistemas corporativos, com foco em padrões arquiteturais modernos, escalabilidade e qualidade de software.",
      },
      {
        degree: "Bacharelado em Sistemas de Informação",
        institution: "Universidade Estácio de Sá · Espírito Santo, Brasil",
        period: "Concluído em 2020",
        description:
          "Base sólida em arquitetura de software, programação orientada a objetos, banco de dados e sistemas corporativos, com ênfase em design escalável, performance e projetos práticos.",
      },
    ],
  },
  contact: {
    title: "Entre em contato",
    subtitle:
      "Estou sempre aberto a novas oportunidades, projetos interessantes ou parcerias.",
    email: "E-mail",
    phone: "Telefone",
    location: "Localização",
    locationValue: "Espinho, Portugal",
    connect: "Conecte-se comigo",
    sendEmail: "Enviar e-mail",
  },
  footer: {
    rights: "Todos os direitos reservados.",
  },
};
