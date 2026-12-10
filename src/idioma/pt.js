/*
  Textos do site em português.
  Cada seção tem seu bloco. O arquivo en.js tem exatamente as mesmas chaves
  em inglês: ao mudar um texto aqui, mude o mesmo texto lá.
  Listas (fatos, linha do tempo, projetos, áreas) seguem a ordem das listas
  dos componentes, que guardam o que não muda de idioma (ícones, links...).
*/
const pt = {
  codigo: "pt-BR",
  meta: {
    titulo: "Marcus Rezende | Desenvolvedor de Software",
    descricao:
      "Portfólio de Marcus Rezende, estudante de Engenharia de Software na UnB e estagiário de TI e dados na ANTAQ. Projetos web, dados e programação competitiva.",
  },

  boasVindas: {
    titulo: "Bem-vindo",
    pular: "Pular",
  },

  nav: {
    links: {
      sobre: "Sobre",
      projetos: "Projetos",
      habilidades: "Habilidades",
      contatos: "Contatos",
    },
    logo: "Marcus Rezende, voltar ao início",
    abrirMenu: "Abrir menu",
    fecharMenu: "Fechar menu",
    ativarClaro: "Ativar tema claro",
    ativarEscuro: "Ativar tema escuro",
    temaClaro: "Tema claro",
    temaEscuro: "Tema escuro",
    trocarIdioma: "Switch to English",
  },

  inicio: {
    status: "Aberto a novas oportunidades",
    saudacao: "Olá, eu sou",
    // Cada frase é uma lista de pedaços [classe, texto]; "destacado" fica laranja
    frases: [
      [["", "Construindo "], ["destacado", "soluções"], ["", " do zero ao deploy"]],
      [["", "Estudante de "], ["destacado", "Engenharia de Software"], ["", " na UnB"]],
      [["", "Transformando "], ["destacado", "ideias"], ["", " em projetos reais"]],
    ],
    verProjetos: "Ver Projetos",
    contato: "Entre em contato",
    verCv: "Ver CV",
    rolar: "Rolar para a seção Sobre",
  },

  terminal: {
    // Nome de cada comando neste idioma
    nomes: {
      perfil: "perfil",
      sobre: "sobre",
      projetos: "projetos",
      habilidades: "habilidades",
      contato: "contato",
      tema: "tema",
    },
    descricoes: {
      perfil: "resumo em código",
      help: "lista os comandos",
      sobre: "quem sou eu",
      projetos: "meus projetos",
      habilidades: "tecnologias que uso",
      contato: "como falar comigo",
      tema: "alterna tema claro/escuro",
      clear: "limpa a tela",
    },
    // Chaves do resumo em código
    perfil: {
      cargo: "cargo",
      cargoValor: "Dev Full Stack",
      formacao: "formacao",
      formacaoValor: "Engenharia de Software · UnB",
      foco: "foco",
      focoValor: "do zero ao deploy",
      disponivel: "disponivel",
    },
    comandosDisponiveis: "Comandos disponíveis:",
    sobre: [
      "Marcus Rezende, estudante de Engenharia de Software",
      "na Universidade de Brasília (UnB) e dev Full Stack.",
      "Gosto de levar ideias do zero ao deploy,",
      "do front-end aos dados.",
    ],
    projetos: [
      "site oficial de uma empresa de animação de eventos",
      "checagem de notícias (projeto da faculdade)",
      "site institucional em React + Tailwind",
    ],
    temaAlterado: "Tema alterado ✨",
    whoami: "visitante 👋 (mas pode me chamar pelo contato)",
    ls: "marcus.js  sobre.txt  projetos/  habilidades.md  contato.vcf",
    sudo: "Permissão negada. Boa tentativa 😄",
    naoEncontrado: (cmd) => `comando não encontrado: ${cmd}. Tente 'help'.`,
    dica: "Digite 'help' para ver os comandos ou clique abaixo.",
    campo: "Digite um comando do terminal",
  },

  sobre: {
    titulo: ["Sobre ", "mim"],
    fotoAlt: "Foto de Marcus Rezende",
    fatos: [
      { titulo: "Eng. de Software", detalhe: "UnB · 7º semestre concluído" },
      { titulo: "Estágio em TI/Dados", detalhe: "ANTAQ" },
      { titulo: "Brasília", detalhe: "DF, Brasil" },
      { titulo: "Full Stack", detalhe: "React + Python" },
    ],
    paragrafos: [
      "Sou estudante de Engenharia de Software na UnB e desenvolvedor Full Stack. Gosto de levar uma ideia do zero até o deploy, com React no front-end e Python, SQL e APIs REST no back-end.",
      "Hoje estagio em TI e Dados na ANTAQ, criando dashboards e tratando dados que apoiam decisões. Antes, desenvolvi sites como freelancer e participei do IEEE EMBS na UnB.",
      "Estou em busca de oportunidades para crescer como desenvolvedor e encarar desafios em produtos reais.",
    ],
    stack: "Stack principal",
    verCv: "Ver CV completo",
    trajetoria: "Minha trajetória",
    // Da mais antiga para a mais recente
    linhaDoTempo: [
      {
        periodo: "ago 2023",
        titulo: "Entrada na UnB",
        lugar: "Engenharia de Software",
        descricao: "Início do bacharelado em Engenharia de Software na Universidade de Brasília.",
      },
      {
        periodo: "set 2024 – jul 2025",
        titulo: "Equipe Titans",
        lugar: "Robótica",
        descricao: "Membro de uma equipe de competição de robótica.",
      },
      {
        periodo: "2024 – 2025",
        titulo: "Desenvolvedor Web Freelancer",
        lugar: "Recreya e Pincel Mágico",
        descricao: "Sites em React e Bootstrap, responsivos e pensados primeiro para o celular.",
      },
      {
        periodo: "nov 2024 – nov 2026",
        titulo: "Membro do IEEE EMBS",
        lugar: "UnB",
        descricao: "Interfaces e scripts para o projeto H2H, em equipe multidisciplinar com Scrum.",
      },
      {
        periodo: "jun 2026 – hoje",
        titulo: "Estagiário de TI / Dados",
        lugar: "ANTAQ",
        descricao: "Dashboards em Qlik Sense e Oracle APEX e tratamento de dados em SQL.",
      },
    ],
  },

  projetos: {
    titulo: ["Meus ", "projetos"],
    subtitulo: "Alguns trabalhos que fiz, da ideia ao deploy.",
    // Na mesma ordem de PROJETOS em Projetos.jsx
    lista: [
      {
        papel: "Freelancer · Design e desenvolvimento",
        descricao:
          "Site oficial de uma empresa de animação de eventos, com catálogo de serviços e contato direto para agendamento.",
      },
      {
        papel: "Projeto em equipe · UnB",
        descricao:
          "Portal de checagem de notícias feito em equipe, com classificação das notícias por IA e um painel com os resultados.",
      },
      {
        papel: "Freelancer · Design e desenvolvimento",
        descricao:
          "Site institucional para uma empresa de recreação, com componentes dinâmicos e visual leve.",
      },
    ],
    abrirSite: (nome) => `Abrir o site ${nome}`,
    printAlt: (nome) => `Página do site ${nome}`,
    tecnologias: "Tecnologias",
    verSite: "Ver site",
    codigo: "Código",
    maisProjetos: "Ver mais projetos no GitHub",
  },

  habilidades: {
    titulo: ["Minhas ", "habilidades"],
    subtitulo: "Do front-end aos dados, o que uso no dia a dia.",
    // Na mesma ordem de AREAS em Habilidades.jsx
    areas: [
      { titulo: "Front-end", prova: "Sites: Pincel Mágico e Recreya." },
      // TODO: trocar por um projeto ou disciplina concreta com Python ou Java
      { titulo: "Back-end", prova: "Lógica de back-end, scripts e integração com APIs." },
      { titulo: "Dados", prova: "Dashboards e tratamento de dados no estágio na ANTAQ." },
      {
        titulo: "Programação competitiva",
        prova: "Algoritmos e estruturas de dados, resolvendo problemas em C++.",
        link: "Perfil no Codeforces",
      },
      { titulo: "Ferramentas", prova: "Trabalho em equipe com Scrum no SeLiga e no IEEE EMBS." },
    ],
    tecnologias: "Tecnologias que uso",
  },

  contatos: {
    // Selo acima do título. Deixe "" para esconder.
    selo: "Disponível para estágio",
    titulo: ["Vamos ", "conversar", "?"],
    texto:
      "Estou aberto a oportunidades de estágio e a novos projetos. O jeito mais rápido de falar comigo é por e-mail ou LinkedIn.",
    assunto: "Contato pelo portfólio",
    enviar: "Enviar e-mail",
    copiar: "Copiar e-mail",
    copiado: "Copiado!",
  },

  footer: {
    direitos: "© 2026 Marcus Rezende | Todos os direitos reservados.",
    voltarTopo: "Voltar ao topo",
    feitoCom: "Feito com",
    amor: "amor",
    lugar: "em Brasília",
  },
};

export default pt;
