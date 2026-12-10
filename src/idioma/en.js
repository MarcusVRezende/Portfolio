/*
  Textos do site em inglês.
  Mesmas chaves de pt.js: ao mudar um texto lá, mude o mesmo texto aqui.
*/
const en = {
  codigo: "en",
  meta: {
    titulo: "Marcus Rezende | Software Developer",
    descricao:
      "Portfolio of Marcus Rezende, Software Engineering student at the University of Brasília (UnB) and IT and Data intern at ANTAQ. Web, data and competitive programming projects.",
  },

  boasVindas: {
    titulo: "Welcome",
    pular: "Skip",
  },

  nav: {
    links: {
      sobre: "About",
      projetos: "Projects",
      habilidades: "Skills",
      contatos: "Contact",
    },
    logo: "Marcus Rezende, back to the top",
    abrirMenu: "Open menu",
    fecharMenu: "Close menu",
    ativarClaro: "Switch to light theme",
    ativarEscuro: "Switch to dark theme",
    temaClaro: "Light theme",
    temaEscuro: "Dark theme",
    trocarIdioma: "Mudar para português",
  },

  inicio: {
    status: "Open to new opportunities",
    saudacao: "Hi, I'm",
    frases: [
      [["", "Building "], ["destacado", "solutions"], ["", " from scratch to deploy"]],
      [["destacado", "Software Engineering"], ["", " student at UnB"]],
      [["", "Turning "], ["destacado", "ideas"], ["", " into real projects"]],
    ],
    verProjetos: "View Projects",
    contato: "Get in touch",
    verCv: "View CV",
    rolar: "Scroll to the About section",
  },

  terminal: {
    nomes: {
      perfil: "profile",
      sobre: "about",
      projetos: "projects",
      habilidades: "skills",
      contato: "contact",
      tema: "theme",
    },
    descricoes: {
      perfil: "summary as code",
      help: "lists the commands",
      sobre: "who I am",
      projetos: "my projects",
      habilidades: "technologies I use",
      contato: "how to reach me",
      tema: "toggles light/dark theme",
      clear: "clears the screen",
    },
    perfil: {
      cargo: "role",
      cargoValor: "Full Stack Dev",
      formacao: "education",
      formacaoValor: "Software Engineering · UnB",
      foco: "focus",
      focoValor: "from scratch to deploy",
      disponivel: "available",
    },
    comandosDisponiveis: "Available commands:",
    sobre: [
      "Marcus Rezende, Software Engineering student at",
      "the University of Brasília (UnB) and Full Stack dev.",
      "I like taking ideas from scratch to deploy,",
      "from front-end to data.",
    ],
    projetos: [
      "official website for an event entertainment company",
      "news fact-checking (university project)",
      "company website in React + Tailwind",
    ],
    temaAlterado: "Theme changed ✨",
    whoami: "visitor 👋 (but feel free to reach out)",
    ls: "marcus.js  about.txt  projects/  skills.md  contact.vcf",
    sudo: "Permission denied. Nice try 😄",
    naoEncontrado: (cmd) => `command not found: ${cmd}. Try 'help'.`,
    dica: "Type 'help' to see the commands or click below.",
    campo: "Type a terminal command",
  },

  sobre: {
    titulo: ["About ", "me"],
    fotoAlt: "Photo of Marcus Rezende",
    fatos: [
      { titulo: "Software Eng.", detalhe: "UnB · 7th semester completed" },
      { titulo: "IT/Data Intern", detalhe: "ANTAQ" },
      { titulo: "Brasília", detalhe: "DF, Brazil" },
      { titulo: "Full Stack", detalhe: "React + Python" },
    ],
    paragrafos: [
      "I'm a Software Engineering student at the University of Brasília (UnB) and a Full Stack developer. I like taking an idea from scratch to deploy, with React on the front end and Python, SQL and REST APIs on the back end.",
      "I'm currently an IT and Data intern at ANTAQ, Brazil's National Waterway Transportation Agency, where I build dashboards and prepare data that supports decision-making. Before that, I built websites as a freelancer and was a member of IEEE EMBS at UnB.",
      "I'm looking for opportunities to grow as a developer and take on real-world product challenges.",
    ],
    stack: "Main stack",
    verCv: "View full CV",
    trajetoria: "My journey",
    linhaDoTempo: [
      {
        periodo: "Aug 2023",
        titulo: "Started at UnB",
        lugar: "Software Engineering",
        descricao: "Began my bachelor's degree in Software Engineering at the University of Brasília.",
      },
      {
        periodo: "Sep 2024 – Jul 2025",
        titulo: "Titans Team",
        lugar: "Robotics",
        descricao: "Member of a robotics competition team.",
      },
      {
        periodo: "2024 – 2025",
        titulo: "Freelance Web Developer",
        lugar: "Recreya and Pincel Mágico",
        descricao: "Websites in React and Bootstrap, responsive and mobile-first.",
      },
      {
        periodo: "Nov 2024 – Nov 2026",
        titulo: "IEEE EMBS Member",
        lugar: "UnB",
        descricao: "Interfaces and scripts for the H2H project, in a multidisciplinary Scrum team.",
      },
      {
        periodo: "Jun 2026 – present",
        titulo: "IT / Data Intern",
        lugar: "ANTAQ",
        descricao: "Dashboards in Qlik Sense and Oracle APEX, and data processing with SQL.",
      },
    ],
  },

  projetos: {
    titulo: ["My ", "projects"],
    subtitulo: "Some of my work, from idea to deploy.",
    lista: [
      {
        papel: "Freelance · Design and development",
        descricao:
          "Official website for an event entertainment company, with a service catalog and direct contact for bookings.",
      },
      {
        papel: "Team project · UnB",
        descricao:
          "News fact-checking portal built as a team, with AI-based news classification and a dashboard with the results.",
      },
      {
        papel: "Freelance · Design and development",
        descricao:
          "Company website for a recreation business, with dynamic components and a clean look.",
      },
    ],
    abrirSite: (nome) => `Open the ${nome} website`,
    printAlt: (nome) => `${nome} website page`,
    tecnologias: "Technologies",
    verSite: "Visit site",
    codigo: "Code",
    maisProjetos: "See more projects on GitHub",
  },

  habilidades: {
    titulo: ["My ", "skills"],
    subtitulo: "From front-end to data, what I use day to day.",
    areas: [
      { titulo: "Front-end", prova: "Websites: Pincel Mágico and Recreya." },
      { titulo: "Back-end", prova: "Back-end logic, scripts and API integration." },
      { titulo: "Data", prova: "Dashboards and data processing in my internship at ANTAQ." },
      {
        titulo: "Competitive programming",
        prova: "Algorithms and data structures, solving problems in C++.",
        link: "Codeforces profile",
      },
      { titulo: "Tools", prova: "Scrum teamwork on SeLiga and at IEEE EMBS." },
    ],
    tecnologias: "Technologies I use",
  },

  contatos: {
    selo: "Available for internships",
    titulo: ["Let's ", "talk", ""],
    texto:
      "I'm open to internship opportunities and new projects. The fastest way to reach me is by email or LinkedIn.",
    assunto: "Reaching out via your portfolio",
    enviar: "Send email",
    copiar: "Copy email",
    copiado: "Copied!",
  },

  footer: {
    direitos: "© 2026 Marcus Rezende | All rights reserved.",
    voltarTopo: "Back to top",
    feitoCom: "Made with",
    amor: "love",
    lugar: "in Brasília",
  },
};

export default en;
