// =====================================================================
// DADOS DO PORTFÓLIO
//
// Como adicionar um projeto novo:
// 1. Copie um bloco { ... } da lista "projetos" abaixo
// 2. Cole no final da lista (lembre da vírgula entre os blocos)
// 3. Preencha os campos. O que ficar vazio ("" ou []) não aparece na página
//
// Textos com { pt: "...", en: "..." } precisam das duas línguas.
// Imagens: coloque em images/ (de preferência .webp) e informe o caminho.
// =====================================================================

// Categorias dos projetos (os botões de filtro só aparecem se houver 2 ou mais em uso)
const categoriasProjetos = {
    "web": {
        nome: { pt: "Desenvolvimento Web", en: "Web Development" },
        filtro: { pt: "Web", en: "Web" }
    },
    "back-end": {
        nome: { pt: "Back-end", en: "Back-end" },
        filtro: { pt: "Back-end", en: "Back-end" }
    },
    "dados": {
        nome: { pt: "Dados", en: "Data" },
        filtro: { pt: "Dados", en: "Data" }
    }
};

// Textos fixos da seção de projetos
const textosProjetos = {
    pt: {
        todos: "Todos",
        demo: "Ver demo",
        github: "Código no GitHub",
        previa: "Prévia do projeto",
        tecnologias: "Tecnologias",
        filtrarPor: "Filtrar projetos por categoria",
        verMais: "Ver mais projetos",
        verMenos: "Mostrar menos"
    },
    en: {
        todos: "All",
        demo: "Live demo",
        github: "Code on GitHub",
        previa: "Project preview",
        tecnologias: "Technologies",
        filtrarPor: "Filter projects by category",
        verMais: "See more projects",
        verMenos: "Show less"
    }
};

// Quantos projetos aparecem antes do botão "Ver mais projetos"
const projetosIniciais = 6;

// Lista de projetos (os primeiros da lista são os que aparecem primeiro)
// Campos opcionais: status, funcionalidades, imagem, posicaoImagem, demo
const projetos = [
    {
        categoria: "web",
        titulo: { pt: "Linha 30 — Hackathon Tech Girls", en: "Linha 30 — Tech Girls Hackathon" },
        status: { pt: "Finalizado", en: "Completed" },
        descricao: {
            pt: "Projeto do Hackathon Tech Girls (tema Saúde Pública): acompanhamento da sífilis na gestação para equipes de UBS, do teste reagente ao parto. Usa IA (Google Gemini) para apoiar a leitura de laudos, com forte foco em segurança e testes automatizados.",
            en: "Tech Girls Hackathon project (Public Health theme): tracking syphilis during pregnancy for primary care (UBS) teams, from the reactive test to delivery. It uses AI (Google Gemini) to support reading lab reports, with a strong focus on security and automated testing."
        },
        tecnologias: ["PHP", "MySQL", "JavaScript", "Google Gemini API"],
        funcionalidades: {
            pt: ["Validação das respostas de IA no servidor", "Proteção contra CSRF e sessão com expiração", "Isolamento de dados por unidade de saúde (UBS)", "90 testes automatizados cobrindo regras clínicas e segurança"],
            en: ["Server-side validation of AI responses", "CSRF protection and session expiration", "Data isolation per health unit (UBS)", "90 automated tests covering clinical rules and security"]
        },
        imagem: "images/proj-linha30.webp",
        posicaoImagem: "top",
        demo: "",
        github: "https://github.com/beatrizalmc/projeto-linha-30"
    },
    {
        categoria: "web",
        titulo: { pt: "Site Profissional: Emerson Personal Trainer", en: "Professional Website: Emerson Personal Trainer" },
        status: { pt: "Quase finalizado", en: "Almost finished" },
        descricao: {
            pt: "Site de um personal trainer real, com foco em conversão pelo WhatsApp, performance, acessibilidade e testes automatizados de ponta a ponta.",
            en: "Website for a real personal trainer, focused on WhatsApp conversion, performance, accessibility and automated end-to-end testing."
        },
        tecnologias: ["TypeScript", "Next.js", "React", "Tailwind CSS", "Playwright"],
        funcionalidades: {
            pt: ["Imagens otimizadas em AVIF/WebP", "Testes de acessibilidade automatizados (axe-core)", "Integração contínua com GitHub Actions"],
            en: ["Optimized AVIF/WebP images", "Automated accessibility testing (axe-core)", "Continuous integration with GitHub Actions"]
        },
        imagem: "images/proj-emerson.webp",
        posicaoImagem: "top",
        demo: "", // [preencher] link do site quando estiver publicado
        github: "https://github.com/beatrizalmc/emerson-personal-trainer"
    },
    {
        categoria: "web",
        titulo: { pt: "Biblioteca Pessoal", en: "Personal Library" },
        status: { pt: "Em andamento", en: "In progress" },
        descricao: {
            pt: "Marginália: uma estante virtual para organizar os seus livros físicos. Aplicação full stack com autenticação própria e testes automatizados.",
            en: "Marginália: a virtual bookshelf to organize your physical books. Full-stack application with custom authentication and automated tests."
        },
        tecnologias: ["React", "Node.js", "Express", "PostgreSQL", "Drizzle ORM", "TanStack Query"],
        funcionalidades: {
            pt: ["Autenticação própria com cookies seguros (httpOnly)", "Validação de dados compartilhada entre front-end e API (Zod)", "Testes automatizados de API e de interface"],
            en: ["Custom authentication with secure (httpOnly) cookies", "Data validation shared between front-end and API (Zod)", "Automated API and UI testing"]
        },
        imagem: "images/proj-marginalia.webp",
        posicaoImagem: "top",
        demo: "",
        github: "https://github.com/beatrizalmc/biblioteca-pessoal"
    },
    {
        categoria: "web",
        titulo: { pt: "Sistema de Gerenciamento de Organização de Casamento", en: "Wedding Planning Management System" },
        status: { pt: "Em andamento", en: "In progress" },
        descricao: {
            pt: "Nuply: o casamento e o dinheiro do casal no mesmo lugar. Reserva, pagamentos a fornecedores, vencimentos e metas, com API própria e testes automatizados.",
            en: "Nuply: the wedding and the couple's money in one place. Savings, vendor payments, due dates and goals, with a custom API and automated testing."
        },
        tecnologias: ["React", "Tailwind CSS", "Node.js", "Express", "PostgreSQL", "Prisma"],
        funcionalidades: {
            pt: ["Gráficos de acompanhamento (Recharts)", "Autenticação segura com Argon2", "Documentação da API em OpenAPI", "Monorepo organizado com pnpm workspaces"],
            en: ["Tracking charts (Recharts)", "Secure authentication with Argon2", "API documentation with OpenAPI", "Monorepo organized with pnpm workspaces"]
        },
        imagem: "images/proj-nuply.webp",
        posicaoImagem: "top",
        demo: "",
        github: "" // [preencher] ainda sem repositório público
    },
    {
        categoria: "web",
        titulo: { pt: "Sistema de Gestão — APAE", en: "Management System — APAE" },
        status: { pt: "Em andamento", en: "In progress" },
        descricao: {
            pt: "Desenvolve+: sistema web para gestão de alunos e professores, pensado para a educação inclusiva na APAE. Projeto acadêmico em grupo, que continua no próximo semestre.",
            en: "Desenvolve+: a web system to manage students and teachers, designed for inclusive education at APAE, a Brazilian non-profit that supports people with intellectual disabilities. Academic group project, continuing next semester."
        },
        tecnologias: ["React", "React Router", "Bootstrap", "Vite"],
        funcionalidades: {
            pt: ["Cadastro de alunos e professores", "Navegação por rotas (alunos, professores, etc.)", "Dados salvos no navegador (localStorage)"],
            en: ["Student and teacher records", "Route-based navigation (students, teachers, etc.)", "Data saved in the browser (localStorage)"]
        },
        imagem: "images/proj-desenvolve.webp",
        posicaoImagem: "top",
        demo: "",
        github: "" // repositório privado (projeto em grupo) — sem link público por enquanto
    },
    {
        categoria: "back-end",
        titulo: { pt: "Altiva — Aluguel de Equipamentos de Aventura", en: "Altiva — Adventure Gear Rental" },
        status: { pt: "Finalizado", en: "Completed" },
        descricao: {
            pt: "Projeto acadêmico de Análise e Desenvolvimento de Sistemas, revisado para portfólio e focado no estudo de APIs. O catálogo e o painel de administração consomem uma API REST em Node.js e Express. O cálculo de aluguel é uma simulação: não reserva estoque nem processa pagamentos.",
            en: "Academic Systems Analysis and Development project, revised for my portfolio and focused on learning APIs. The catalog and the admin panel consume a REST API built with Node.js and Express. The rental calculation is a simulation: it does not reserve stock or process payments."
        },
        tecnologias: ["Node.js", "Express", "MySQL", "API REST", "JavaScript"],
        funcionalidades: {
            pt: ["Catálogo de equipamentos consumindo a API", "Painel de administração", "Interface em HTML, CSS e módulos JavaScript com Fetch", "Simulação do valor do aluguel"],
            en: ["Gear catalog consuming the API", "Admin panel", "Interface built with HTML, CSS and JavaScript modules using Fetch", "Rental price simulation"]
        },
        imagem: "images/proj-altiva.webp",
        posicaoImagem: "center",
        demo: "",
        github: "https://github.com/beatrizalmc/projeto-altiva-api"
    },
    {
        categoria: "back-end",
        titulo: { pt: "Automação de Organização de E-mail", en: "Email Organization Automation" },
        status: { pt: "Em andamento", en: "In progress" },
        descricao: {
            pt: "Script em Python que organiza automaticamente e-mails do Gmail e do Outlook a partir de regras configuráveis, executado periodicamente por integração contínua.",
            en: "Python script that automatically organizes Gmail and Outlook emails based on configurable rules, run periodically through continuous integration."
        },
        tecnologias: ["Python", "Gmail API", "Microsoft Graph API", "GitHub Actions"],
        funcionalidades: {
            pt: ["Autenticação via OAuth 2.0", "Regras de organização definidas em YAML", "Execução automática a cada 4 horas", "Testes automatizados a cada push"],
            en: ["OAuth 2.0 authentication", "Organization rules defined in YAML", "Automatic run every 4 hours", "Automated tests on every push"]
        },
        imagem: "",
        posicaoImagem: "top",
        demo: "",
        github: "" // [preencher] ainda sem repositório público
    },
    {
        categoria: "web",
        titulo: { pt: "Meu Portfólio", en: "My Portfolio" },
        status: { pt: "Finalizado", en: "Completed" },
        descricao: {
            pt: "Meu portfólio profissional, desenvolvido com HTML, CSS e JavaScript e publicado no GitHub Pages.",
            en: "My professional portfolio, built with HTML, CSS and JavaScript and published on GitHub Pages."
        },
        tecnologias: ["HTML", "CSS", "JavaScript", "Bootstrap"],
        funcionalidades: {
            pt: ["Versões em português e inglês", "Tema claro e escuro", "Layout responsivo"],
            en: ["Portuguese and English versions", "Light and dark theme", "Responsive layout"]
        },
        imagem: "images/proj-portfolio.webp",
        posicaoImagem: "top",
        demo: "",
        github: "https://github.com/beatrizalmc/meu-portfolio"
    },
    {
        categoria: "web",
        titulo: { pt: "Gerenciador de Cursos", en: "Course Manager" },
        status: { pt: "Finalizado", en: "Completed" },
        descricao: {
            pt: "Certifika: gerenciador de certificados para organizar cursos, eventos e certificações em um só lugar, com filtros por área e situação e o total de horas acumuladas. Desenvolvido com React e Tailwind CSS.",
            en: "Certifika: a certificate manager to organize courses, events and certifications in one place, with filters by area and status and the total hours completed. Built with React and Tailwind CSS."
        },
        tecnologias: ["React", "Tailwind CSS"],
        funcionalidades: { pt: [], en: [] },
        imagem: "images/proj-gerenciador-cursos.webp",
        posicaoImagem: "top",
        demo: "",
        github: "https://github.com/beatrizalmc/gerenciador-de-cursos-react"
    },
    {
        categoria: "web",
        titulo: { pt: "Gerador de CSS com IA", en: "AI CSS Generator" },
        status: { pt: "Finalizado", en: "Completed" },
        descricao: {
            pt: "Gerador de código CSS com IA: você descreve o efeito que imagina e a ferramenta gera o código.",
            en: "AI-powered CSS code generator: you describe the effect you have in mind and the tool generates the code."
        },
        tecnologias: [], // [preencher]
        funcionalidades: { pt: [], en: [] },
        imagem: "images/proj-css-generator.webp",
        posicaoImagem: "top",
        demo: "",
        github: "https://github.com/beatrizalmc/css-generator"
    },
    {
        categoria: "web",
        titulo: { pt: "Flappy Bird", en: "Flappy Bird" },
        status: { pt: "Finalizado", en: "Completed" },
        descricao: {
            pt: "Clone do famoso jogo Flappy Bird, desenvolvido com HTML, CSS e JavaScript.",
            en: "Clone of the famous Flappy Bird game, built with HTML, CSS and JavaScript."
        },
        tecnologias: ["HTML", "CSS", "JavaScript"],
        funcionalidades: { pt: [], en: [] },
        imagem: "images/proj-flappybird.webp",
        posicaoImagem: "top",
        demo: "",
        github: "https://github.com/beatrizalmc/projeto-flappy-bird"
    },
    {
        categoria: "web",
        titulo: { pt: "Mario Jump Game", en: "Mario Jump Game" },
        status: { pt: "Finalizado", en: "Completed" },
        descricao: {
            pt: "Mini jogo inspirado no clássico Mario, desenvolvido com HTML, CSS e JavaScript puro, com foco em treinar lógica de programação, manipulação do DOM e eventos.",
            en: "Mini game inspired by the classic Mario, built with plain HTML, CSS and JavaScript, focused on practicing programming logic, DOM manipulation and events."
        },
        tecnologias: ["HTML", "CSS", "JavaScript"],
        funcionalidades: { pt: [], en: [] },
        imagem: "images/proj-mario.webp",
        posicaoImagem: "bottom",
        demo: "",
        github: "https://github.com/beatrizalmc/mario-jump-game"
    }

    // ---------------------------------------------------------------
    // Projetos que estavam na versão antiga do portfólio.
    // Para voltar a exibir um deles, copie o bloco de um projeto acima,
    // preencha e use a imagem (.png) que já está na pasta images/:
    //
    // Calculadora com React     | calculadora-react-dio          | proj-calculadora.webp
    // Teclado Musical           | projeto-teclado-musical        | proj-teclado-musical.webp
    // Sistema bancário em PHP   | sistema-bancario-em-php        | proj-banco-php.webp        (back-end)
    // Simulação de Mercado (Py) | Simulacao-de-Mercado-com-Python| proj-mercado-python.webp   (back-end)
    // Videogame Sales Analysis  | videogame-sales-analysis       | proj-videogame.webp        (dados)
    // Formulário de Matrícula   | formulario-matricula           | proj-form-matricula.webp
    // Pokedex com consumo de API| projeto-pokedex-js             | proj-pokedex.webp
    // ---------------------------------------------------------------
];

// =====================================================================
// HABILIDADES
//
// Como adicionar ou mudar uma tecnologia:
// 1. Ache o grupo certo na lista "habilidades" abaixo
// 2. Copie uma linha { nome: "...", nivel: "..." } e ajuste
// 3. Níveis possíveis: "avancado", "intermediario", "basico-intermediario",
//    "basico" ou "estudando"
// 4. Visual da tecnologia (opcional): "icone" com o caminho de um .svg em
//    images/tech/, ou "sigla" com 2 ou 3 letras. Se não tiver nenhum, fica só o nome.
// =====================================================================

// Níveis: "pontos" define quantas bolinhas ficam preenchidas (de 3)
const niveisHabilidades = {
    "estudando": { texto: { pt: "Estudando", en: "Learning" }, pontos: 0 },
    "basico": { texto: { pt: "Básico", en: "Basic" }, pontos: 1 },
    "basico-intermediario": { texto: { pt: "Básico a intermediário", en: "Basic to intermediate" }, pontos: 1.5 },
    "intermediario": { texto: { pt: "Intermediário", en: "Intermediate" }, pontos: 2 },
    "avancado": { texto: { pt: "Avançado", en: "Advanced" }, pontos: 3 }
};

// Níveis mostrados na legenda (o "basico-intermediario" é só um meio-termo)
const niveisLegenda = ["avancado", "intermediario", "basico", "estudando"];

const habilidades = [
    {
        titulo: { pt: "Front-end", en: "Front-end" },
        itens: [
            { nome: "HTML", nivel: "avancado", icone: "images/tech/html5.svg" },
            { nome: "CSS", nivel: "avancado", icone: "images/tech/css3.svg" },
            { nome: "JavaScript", nivel: "intermediario", icone: "images/tech/javascript.svg" },
            { nome: "React", nivel: "intermediario", icone: "images/tech/react.svg" },
            { nome: "Bootstrap", nivel: "intermediario", icone: "images/tech/bootstrap.svg" },
            { nome: "Tailwind CSS", nivel: "intermediario", icone: "images/tech/tailwindcss.svg" },
            { nome: "TypeScript", nivel: "basico", icone: "images/tech/typescript.svg" },
            { nome: "SASS", nivel: "basico", icone: "images/tech/sass.svg" },
            { nome: "Next.js", nivel: "basico", icone: "images/tech/nextjs.svg" }
        ]
    },
    {
        titulo: { pt: "Back-end", en: "Back-end" },
        itens: [
            { nome: "PHP", nivel: "intermediario", icone: "images/tech/php.svg" },
            { nome: "Python", nivel: "intermediario", icone: "images/tech/python.svg" },
            { nome: "Node.js", nivel: "intermediario", icone: "images/tech/nodejs.svg" },
            { nome: "Express", nivel: "basico", icone: "images/tech/express.svg" },
            { nome: "C#", nivel: "estudando", icone: "images/tech/csharp.svg" },
            { nome: ".NET", nivel: "estudando", icone: "images/tech/dotnetcore.svg" }
        ]
    },
    {
        titulo: { pt: "Banco de dados", en: "Databases" },
        itens: [
            { nome: "SQL", nivel: "intermediario", sigla: "SQL" },
            { nome: "MySQL", nivel: "intermediario", icone: "images/tech/mysql.svg" },
            { nome: "SQL Server", nivel: "intermediario", icone: "images/tech/microsoftsqlserver.svg" },
            { nome: "PostgreSQL", nivel: "basico", icone: "images/tech/postgresql.svg" },
            { nome: "ORMs (Prisma, Drizzle, Entity Framework)", nivel: "basico", sigla: "ORM" }
        ]
    },
    {
        titulo: { pt: "Dados e Business Intelligence", en: "Data and Business Intelligence" },
        itens: [
            { nome: "Excel", nivel: "avancado", sigla: "XL" },
            { nome: "Power BI", nivel: "intermediario", sigla: "BI" },
            { nome: "Power Automate", nivel: "basico", sigla: "PA" },
            { nome: "VBA", nivel: "basico", sigla: "VB" },
            { nome: "Power Apps", nivel: "basico", sigla: "Ap" }
        ]
    },
    {
        titulo: { pt: "Ferramentas e métodos", en: "Tools and methods" },
        itens: [
            { nome: "Git/GitHub", nivel: "intermediario", icone: "images/tech/git.svg" },
            { nome: "Figma", nivel: "intermediario", icone: "images/tech/figma.svg" },
            { nome: "Docker", nivel: "basico", icone: "images/tech/docker.svg" },
            { nome: "GitHub Actions", nivel: "basico", icone: "images/tech/githubactions.svg" },
            { nome: { pt: "Testes automatizados (Vitest, Playwright)", en: "Automated testing (Vitest, Playwright)" }, nivel: "basico", sigla: "QA" },
            { nome: { pt: "Metodologias ágeis (Kanban)", en: "Agile methodologies (Kanban)" }, nivel: "basico-intermediario", sigla: "Ag" }
        ]
    },
    {
        titulo: { pt: "Idiomas", en: "Languages" },
        itens: [
            { nome: { pt: "Inglês", en: "English" }, nivel: "intermediario", sigla: "EN" }
        ]
    }
];

// =====================================================================
// EXPERIÊNCIA, FORMAÇÃO E CURSOS
//
// Datas no formato "AAAA-MM" (ex.: "2026-08").
// - Experiência com "fim" vazio ("") é a atual: o período mostra "atual"
//   e o tempo de duração é recalculado sozinho a cada visita.
// - A duração conta os meses de início e de fim (ex.: jan/2026 a abr/2026 = 4 meses).
// - Os itens ficam na ordem em que aparecem aqui (do mais recente para o mais antigo).
// =====================================================================

const textosExperiencia = {
    pt: {
        atual: "atual",
        andamento: "Em andamento",
        concluido: "Concluído",
        experiencia: "Experiência profissional",
        iniciacao: "Iniciação científica",
        formacao: "Formação acadêmica",
        cursos: "Cursos e certificações",
        verCredencial: "Ver certificado",
        mes: "mês", meses: "meses", ano: "ano", anos: "anos", e: "e",
        mesesAbreviados: ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"]
    },
    en: {
        atual: "present",
        andamento: "In progress",
        concluido: "Completed",
        experiencia: "Work experience",
        iniciacao: "Scientific research",
        formacao: "Education",
        cursos: "Courses and certifications",
        verCredencial: "View certificate",
        mes: "month", meses: "months", ano: "year", anos: "years", e: "and",
        mesesAbreviados: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
    }
};

const experiencias = [
    {
        cargo: { pt: "Estagiária em Dados", en: "Data Intern" },
        empresa: "COCAL",
        inicio: "2026-08",
        fim: "",
        descricao: {
            pt: "Manipulação, organização e tratamento de dados em planilhas, estruturando informações para apoiar análises e subsidiar a tomada de decisão. Construção e manutenção de relatórios e dashboards interativos no Power BI. Desenvolvo e otimizo fluxos de trabalho utilizando Power Automate, e criei automações em VBA que reduziram o tempo gasto em tarefas repetitivas.",
            en: "Manipulation, organization and processing of data in spreadsheets, structuring information to support analyses and decision-making. Building and maintaining reports and interactive dashboards in Power BI. I develop and optimize workflows using Power Automate, and I built VBA automations that cut the time spent on repetitive tasks."
        },
        tecnologias: ["Excel", "VBA", "Power BI", "Power Automate", "Power Apps"]
    },
    {
        cargo: { pt: "Monitora voluntária — Padrões para Conteúdo Web", en: "Volunteer Teaching Assistant — Web Content Standards" },
        empresa: "UNOESTE",
        inicio: "2026-04",
        fim: "2026-06",
        descricao: {
            pt: "Participei como monitora da disciplina de Padrões para Conteúdo Web, ensinando aos alunos novos uma introdução sobre HTML e CSS.",
            en: "I worked as a teaching assistant for the Web Content Standards course, teaching new students an introduction to HTML and CSS."
        },
        tecnologias: ["HTML", "CSS", { pt: "Ensino", en: "Teaching" }]
    },
    {
        cargo: { pt: "Estágio em Desenvolvimento", en: "Development Internship" },
        empresa: "OxigenWeb",
        inicio: "2026-01",
        fim: "2026-04",
        descricao: {
            pt: "Atuei no desenvolvimento de sites para treinamento, utilizando como referência projetos já existentes montados no Figma e que já subiram para produção. Atuação em front-end e back-end, com uso de HTML, CSS, JavaScript, Bootstrap, Swiper e PHP. Apoio em atividades de suporte técnico e atendimento ao cliente.",
            en: "I worked on developing training websites, using as a reference existing projects built in Figma that had already gone into production. I worked on both front-end and back-end, using HTML, CSS, JavaScript, Bootstrap, Swiper and PHP. I also supported technical support and customer service activities."
        },
        tecnologias: ["HTML", "CSS", "JavaScript", "PHP", { pt: "Suporte técnico", en: "Technical support" }]
    },
    {
        cargo: { pt: "Analista de Atendimento Comercial", en: "Customer Service Analyst" },
        empresa: "SABESP",
        inicio: "2024-05",
        fim: "2025-06",
        descricao: {
            pt: "Atuei na análise e solução de problemas relacionados a medições e faturamentos, desenvolvendo raciocínio lógico, análise de dados e atenção a detalhes. Apoiei processos administrativos com foco em organização e gestão de informações. Realizava em média 60 atendimentos por dia em 5 horas e reduzi pela metade o tempo médio de atendimento, mantendo a qualidade. Atendi clientes internos e externos, aprimorando habilidades de comunicação e empatia. Trabalhei em equipe em um ambiente dinâmico, aprimorando a colaboração e a gestão de prioridades.",
            en: "I worked on analyzing and solving problems related to measurements and billing, developing logical reasoning, data analysis and attention to detail. I supported administrative processes with a focus on organization and information management. I handled an average of 60 customer calls a day in 5 hours and cut the average handling time in half while keeping quality. I served internal and external customers, improving communication and empathy skills. I worked in a team in a dynamic environment, improving collaboration and priority management."
        },
        tecnologias: [
            { pt: "Atendimento ao cliente", en: "Customer service" },
            "Excel",
            { pt: "Análise de dados", en: "Data analysis" },
            { pt: "Trabalho em equipe", en: "Teamwork" }
        ]
    },
    {
        cargo: { pt: "Estágio Administrativo", en: "Administrative Internship" },
        empresa: { pt: "Tribunal de Justiça do Estado de São Paulo", en: "Court of Justice of the State of São Paulo" },
        inicio: "2019-01",
        fim: "2020-01",
        descricao: {
            pt: "Realizava organização e arquivamento de processos físicos e digitais, desenvolvendo atenção aos detalhes e responsabilidade no controle de documentos. Atuava no recebimento e envio de malotes, garantindo a integridade e rastreabilidade das informações. Prestava atendimento ao público e suporte interno, fortalecendo habilidades de comunicação e empatia no contato com usuários. Colaborei com a equipe em atividades administrativas, aprimorando a organização, responsabilidade e cumprimento de prazos.",
            en: "I organized and filed physical and digital case files, developing attention to detail and responsibility in document control. I handled receiving and sending parcels, ensuring the integrity and traceability of information. I served the public and provided internal support, strengthening communication and empathy skills. I collaborated with the team on administrative activities, improving organization, responsibility and deadline compliance."
        },
        tecnologias: [
            { pt: "Atendimento ao cliente", en: "Customer service" },
            "Excel",
            { pt: "Trabalho em equipe", en: "Teamwork" }
        ]
    }
];

// Iniciação científica (sem datas por enquanto)
const iniciacaoCientifica = [
    {
        titulo: { pt: "Bolsista de iniciação científica (PROBIC)", en: "Scientific research scholar (PROBIC)" },
        instituicao: "UNOESTE",
        status: "andamento",
        descricao: {
            pt: "Pesquisa: estudo sobre o uso de Machine Learning no acompanhamento do desempenho infantil.",
            en: "Research: a study on the use of Machine Learning to monitor child performance."
        },
        tecnologias: ["Machine Learning"]
    }
];

// Formação acadêmica. status: "andamento" ou "concluido"
const formacao = [
    {
        curso: { pt: "Análise e Desenvolvimento de Sistemas", en: "Systems Analysis and Development" },
        instituicao: "UNOESTE",
        status: "andamento",
        detalhe: { pt: "3º de 5 semestres", en: "3rd of 5 semesters" },
        inicio: "2025-10",
        fim: "2027-12" // previsão de conclusão
    },
    {
        curso: { pt: "Pós-graduação em Saúde Pública", en: "Postgraduate studies in Public Health" },
        instituicao: "Faculdade Líbano",
        status: "concluido",
        detalhe: { pt: "", en: "" },
        inicio: "2024-10",
        fim: "2025-10"
    },
    {
        curso: { pt: "Biomedicina", en: "Biomedicine" },
        instituicao: "UNOESTE",
        status: "concluido",
        detalhe: { pt: "", en: "" },
        inicio: "2020-01",
        fim: "2023-12"
    }
];

// Cursos e certificações: o bloco só aparece na página quando houver itens aqui.
// Para adicionar, tire as barras (//) do modelo abaixo e preencha:
//
// {
//     nome: { pt: "[preencher]", en: "[fill in]" },
//     instituicao: "[preencher]",
//     ano: "[preencher]",          // ex.: "2026"
//     cargaHoraria: "",            // ex.: "40h" (opcional)
//     link: ""                     // link do certificado (opcional)
// }
const cursos = [
];
