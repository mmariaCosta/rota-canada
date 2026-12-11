import { useState } from "react";

// ============================================================
// CONSTANTES BÁSICAS
// ============================================================

const monthNames = [
  { pt: "Janeiro", en: "January" },
  { pt: "Fevereiro", en: "February" },
  { pt: "Março", en: "March" },
  { pt: "Abril", en: "April" },
  { pt: "Maio", en: "May" },
  { pt: "Junho", en: "June" },
  { pt: "Julho", en: "July" },
  { pt: "Agosto", en: "August" },
  { pt: "Setembro", en: "September" },
  { pt: "Outubro", en: "October" },
  { pt: "Novembro", en: "November" },
  { pt: "Dezembro", en: "December" },
];

const trackNames = {
  english: { pt: "Inglês profissional", en: "Professional English" },
  french: { pt: "Francês", en: "French" },
  technical: { pt: "Fundamentos técnicos", en: "Technical fundamentals" },
  security: { pt: "Cibersegurança", en: "Cybersecurity" },
  cloud: { pt: "Cloud / AWS", en: "Cloud / AWS" },
  software: { pt: "Arquitetura de software", en: "Software architecture" },
  integration: { pt: "Integração", en: "Integration" },
  career: { pt: "Carreira profissional", en: "Professional career" },
  immigration: { pt: "Imigração", en: "Immigration" },
  study: { pt: "Especialização formal", en: "Formal education" },
};

// ============================================================
// TIPOS DE MISSÃO (definem o conteúdo gerado automaticamente)
// ============================================================

const typeDefinitions = {
  STUDY: {
    label: { pt: "Estudo", en: "Study" },
    defaultTime: "45–60 min",
    objective: (m) => ({
      pt: `Compreender e consolidar o conteúdo de "${m.title.pt}", registrando conceitos, exemplos e dúvidas.`,
      en: `Understand and consolidate "${m.title.en}", recording concepts, examples and questions.`,
    }),
    relevance: (m, track) => ({
      pt: `Amplia a base de ${track.pt.toLowerCase()} necessária para as próximas etapas.`,
      en: `Expands the ${track.en.toLowerCase()} foundation needed for upcoming steps.`,
    }),
    evidence: {
      pt: [
        "Anotações estruturadas do estudo.",
        "Resumo com suas próprias palavras.",
        "Exemplos, links ou referências úteis.",
        "Dúvidas registradas para revisão.",
      ],
      en: [
        "Structured study notes.",
        "Summary in your own words.",
        "Examples, links or useful references.",
        "Questions recorded for review.",
      ],
    },
  },
  BUILD: {
    label: { pt: "Construção", en: "Build" },
    defaultTime: "90–150 min",
    objective: (m) => ({
      pt: `Construir algo concreto a partir de "${m.title.pt}", deixando uma entrega pública e revisável.`,
      en: `Build something concrete from "${m.title.en}", leaving a public and reviewable deliverable.`,
    }),
    relevance: (m, track) => ({
      pt: `Transforma ${track.pt.toLowerCase()} em entrega demonstrável e portfólio.`,
      en: `Turns ${track.en.toLowerCase()} into a demonstrable deliverable and portfolio piece.`,
    }),
    evidence: {
      pt: [
        "Repositório, documento ou protótipo publicado.",
        "README ou documentação curta explicando decisões.",
        "Prints, diagramas ou links.",
        "Limitações e próximos passos anotados.",
      ],
      en: [
        "Repository, document or prototype published.",
        "README or short documentation explaining decisions.",
        "Screenshots, diagrams or links.",
        "Limitations and next steps noted.",
      ],
    },
  },
  PRACTICE: {
    label: { pt: "Prática", en: "Practice" },
    defaultTime: "30–60 min",
    objective: (m) => ({
      pt: `Praticar repetidamente "${m.title.pt}" para automatizar o que já foi estudado.`,
      en: `Practice "${m.title.en}" repeatedly to automate what has already been studied.`,
    }),
    relevance: (m, track) => ({
      pt: `Consolida ${track.pt.toLowerCase()} por repetição deliberada.`,
      en: `Consolidates ${track.en.toLowerCase()} through deliberate repetition.`,
    }),
    evidence: {
      pt: [
        "Registro da sessão (data, duração, exercícios).",
        "Erros ou dificuldades encontradas.",
        "Métricas (tempo, acertos, labs concluídos).",
        "Próximo passo definido.",
      ],
      en: [
        "Session log (date, duration, exercises).",
        "Errors or difficulties found.",
        "Metrics (time, hits, labs completed).",
        "Next step defined.",
      ],
    },
  },
  RESEARCH: {
    label: { pt: "Pesquisa", en: "Research" },
    defaultTime: "30–60 min",
    objective: (m) => ({
      pt: `Pesquisar "${m.title.pt}" em fontes confiáveis e produzir uma decisão ou resumo acionável.`,
      en: `Research "${m.title.en}" from reliable sources and produce an actionable decision or summary.`,
    }),
    relevance: (m, track) => ({
      pt: `Reduz incerteza sobre ${track.pt.toLowerCase()} antes de uma decisão importante.`,
      en: `Reduces uncertainty about ${track.en.toLowerCase()} before an important decision.`,
    }),
    evidence: {
      pt: [
        "Lista de fontes consultadas com links.",
        "Resumo comparativo ou tabela de opções.",
        "Decisão tomada e justificativa.",
        "Riscos ou pontos a revisar.",
      ],
      en: [
        "List of consulted sources with links.",
        "Comparative summary or options table.",
        "Decision made and rationale.",
        "Risks or points to review.",
      ],
    },
  },
  REVIEW: {
    label: { pt: "Revisão", en: "Review" },
    defaultTime: "45–60 min",
    objective: (m) => ({
      pt: `Revisar "${m.title.pt}" e ajustar o plano com base no que funcionou.`,
      en: `Review "${m.title.en}" and adjust the plan based on what worked.`,
    }),
    relevance: (m, track) => ({
      pt: `Consolida ${track.pt.toLowerCase()} e evita acumular dívidas técnicas ou emocionais.`,
      en: `Consolidates ${track.en.toLowerCase()} and prevents technical or emotional debt.`,
    }),
    evidence: {
      pt: [
        "Resumo do que funcionou e do que ajustar.",
        "Lista de pendências resolvidas e remanescentes.",
        "Mudanças feitas no plano.",
        "Próximo bloco planejado.",
      ],
      en: [
        "Summary of what worked and what to adjust.",
        "List of resolved and remaining pending items.",
        "Changes made to the plan.",
        "Next block planned.",
      ],
    },
  },
  SHIP: {
    label: { pt: "Entrega", en: "Ship" },
    defaultTime: "60–120 min",
    objective: (m) => ({
      pt: `Publicar ou entregar "${m.title.pt}" de forma pública e revisável.`,
      en: `Publish or deliver "${m.title.en}" publicly and reviewably.`,
    }),
    relevance: (m, track) => ({
      pt: `Materializa ${track.pt.toLowerCase()} em algo que outra pessoa pode ver, testar ou contratar.`,
      en: `Turns ${track.en.toLowerCase()} into something someone else can see, test or hire for.`,
    }),
    evidence: {
      pt: [
        "Link público (LinkedIn, GitHub, blog, certificado).",
        "Descrição curta do que foi entregue.",
        "Feedback recebido ou observado.",
        "Próxima entrega planejada.",
      ],
      en: [
        "Public link (LinkedIn, GitHub, blog, certificate).",
        "Short description of what was delivered.",
        "Feedback received or observed.",
        "Next delivery planned.",
      ],
    },
  },
};

// ============================================================
// HELPERS PARA DEFINIR MISSÕES E MARCOS DE FORMA CURTA
// ============================================================

const M = (trackId, type, pt, en, opts = {}) => ({
  trackId,
  type,
  title: { pt, en },
  ...(opts.time && { time: opts.time }),
  ...(opts.linkedLibraryId && { linkedLibraryId: opts.linkedLibraryId }),
});

const ML = (pt, en) => ({ pt, en });
const TH = (pt, en) => ({ pt, en });

// ============================================================
// DEFINIÇÃO DAS FASES
// ============================================================
//
// detailLevel:
//   "monthly"    → 2027-2028: missões nomeadas mês a mês
//   "quarterly"  → 2029-2033: missões nomeadas por trimestre (2-3/mês)
//   "annual"     → 2034-2035: tema anual + marcos semestrais + templates rotativos
//
// ============================================================

const phaseDefinitions = [
  // ------------------------------------------------------------
  // FASE 1 — 2027-2028 — FUNDAÇÃO E MIGRAÇÃO PARA CYBER
  // ------------------------------------------------------------
  {
    id: 1,
    startYear: 2027,
    endYear: 2028,
    years: "2027–2028",
    active: true,
    detailLevel: "monthly",
    strategy: {
      pt: "Sair do suporte/ERP e entrar em cibersegurança, concluir a FIAP e chegar ao inglês CLB 7+.",
      en: "Move from support/ERP into cybersecurity, complete the FIAP degree and reach English CLB 7+.",
    },
    title: { pt: "Fundação e migração para cyber", en: "Foundation and migration to cyber" },
    description: {
      pt: "FIAP + primeiro emprego em cyber + inglês técnico. O objetivo é alinhar sua experiência à NOC 21220 (Cybersecurity specialists) antes de 2029.",
      en: "FIAP + first cyber job + technical English. The goal is to align your experience to NOC 21220 (Cybersecurity specialists) before 2029.",
    },
    months: [
      // ===== JANEIRO 2027 =====
      {
        year: 2027,
        monthIndex: 0,
        theme: TH("Preparação e diagnóstico", "Setup and diagnosis"),
        milestone: ML(
          "Ambiente configurado, diagnóstico de inglês feito e mapa de vagas em cyber iniciado.",
          "Environment configured, English diagnosis done and cyber job map started."
        ),
        missions: [
          M("security", "BUILD", "Configurar ambiente profissional: WSL2, VSCode, Docker, Git e Kali Linux básico", "Set up professional environment: WSL2, VSCode, Docker, Git and basic Kali Linux", { time: "120–180 min" }),
          M("security", "STUDY", "Revisar OWASP Top 10 e documentar as 10 categorias com mitigações", "Review OWASP Top 10 and document the 10 categories with mitigations", { linkedLibraryId: "suggested-owasp" }),
          M("english", "PRACTICE", "Fazer diagnóstico EF SET e definir rotina semanal de estudo de inglês", "Take EF SET diagnosis and define a weekly English study routine"),
          M("career", "RESEARCH", "Mapear 5 vagas de Analista de Segurança Júnior e listar requisitos recorrentes", "Map 5 Junior Security Analyst openings and list recurring requirements"),
        ],
      },
      // ===== FEVEREIRO 2027 =====
      {
        year: 2027,
        monthIndex: 1,
        theme: TH("Início FIAP e vocabulário técnico", "FIAP start and technical vocabulary"),
        milestone: ML(
          "FIAP iniciada, primeiros labs de SQL Injection concluídos e 30 termos técnicos estudados.",
          "FIAP started, first SQL Injection labs completed and 30 technical terms studied."
        ),
        missions: [
          M("security", "STUDY", "FIAP: iniciar módulos de fundamentos de segurança", "FIAP: start security fundamentals modules"),
          M("security", "PRACTICE", "PortSwigger: completar 2 labs de SQL Injection", "PortSwigger: complete 2 SQL Injection labs", { linkedLibraryId: "suggested-portswigger" }),
          M("english", "PRACTICE", "Estudar 30 termos técnicos de segurança em inglês e criar flashcards", "Study 30 technical security terms in English and create flashcards"),
          M("career", "REVIEW", "Documentar tarefas do estágio atual e identificar as que podem virar tarefas de cyber", "Document current internship tasks and identify which can become cyber tasks"),
        ],
      },
      // ===== MARÇO 2027 =====
      {
        year: 2027,
        monthIndex: 2,
        theme: TH("Criptografia e XSS", "Cryptography and XSS"),
        milestone: ML(
          "Criptografia básica dominada, 3 labs de XSS concluídos e reunião com gestor realizada.",
          "Basic cryptography mastered, 3 XSS labs completed and manager meeting done."
        ),
        missions: [
          M("security", "PRACTICE", "PortSwigger: completar 3 labs de XSS", "PortSwigger: complete 3 XSS labs", { linkedLibraryId: "suggested-portswigger" }),
          M("security", "STUDY", "FIAP: aprofundar em criptografia simétrica e assimétrica", "FIAP: go deeper into symmetric and asymmetric cryptography"),
          M("english", "PRACTICE", "Assistir 1 talk do OWASP em inglês e resumir em 200 palavras", "Watch 1 OWASP talk in English and summarize in 200 words"),
          M("career", "SHIP", "Reunião com gestor do estágio propondo 1-2 tarefas de segurança", "Meeting with internship manager proposing 1-2 security tasks"),
        ],
      },
      // ===== ABRIL 2027 =====
      {
        year: 2027,
        monthIndex: 3,
        theme: TH("Primeira API segura", "First secure API"),
        milestone: ML(
          "API com autenticação JWT publicada no GitHub e artigo técnico em inglês iniciado.",
          "JWT-authenticated API published on GitHub and technical article in English started."
        ),
        missions: [
          M("security", "BUILD", "Construir API Node.js com autenticação JWT e documentar ameaças", "Build Node.js API with JWT authentication and document threats"),
          M("security", "STUDY", "Estudar OWASP API Security Top 10", "Study OWASP API Security Top 10"),
          M("english", "SHIP", "Escrever 1 artigo técnico em inglês sobre JWT e publicar no LinkedIn", "Write 1 technical article in English about JWT and publish on LinkedIn"),
          M("career", "BUILD", "Atualizar LinkedIn com foco em cyber e publicar primeiro post técnico", "Update LinkedIn with cyber focus and publish first technical post"),
        ],
      },
      // ===== MAIO 2027 =====
      {
        year: 2027,
        monthIndex: 4,
        theme: TH("SIEM e home lab", "SIEM and home lab"),
        milestone: ML(
          "SIEM (Wazuh) rodando em home lab e sendo alimentado por um agente.",
          "SIEM (Wazuh) running in home lab and fed by an agent."
        ),
        missions: [
          M("security", "BUILD", "Montar home lab: Wazuh SIEM + agente em VM Linux", "Set up home lab: Wazuh SIEM + agent in a Linux VM"),
          M("security", "STUDY", "FIAP: concluir módulos do semestre 1", "FIAP: complete semester 1 modules"),
          M("english", "PRACTICE", "Praticar speaking: explicar 3 ataques em inglês para a câmera", "Practice speaking: explain 3 attacks in English to the camera"),
          M("career", "BUILD", "Publicar README do projeto de API segura no GitHub", "Publish secure API project README on GitHub"),
        ],
      },
      // ===== JUNHO 2027 =====
      {
        year: 2027,
        monthIndex: 5,
        theme: TH("AWS Cloud Practitioner", "AWS Cloud Practitioner"),
        milestone: ML(
          "Curso AWS CP concluído e scanner de vulnerabilidades documentado.",
          "AWS CP course completed and vulnerability scanner documented."
        ),
        missions: [
          M("cloud", "STUDY", "AWS Skill Builder: concluir o curso Cloud Practitioner", "AWS Skill Builder: complete the Cloud Practitioner course", { linkedLibraryId: "suggested-aws" }),
          M("security", "BUILD", "Projeto: scanner de vulnerabilidades com OWASP ZAP em ambiente controlado", "Project: vulnerability scanner with OWASP ZAP in a controlled environment"),
          M("english", "REVIEW", "Consolidar 100 termos técnicos de segurança revisando flashcards", "Consolidate 100 technical security terms by reviewing flashcards"),
          M("career", "REVIEW", "Revisão semestral: o que funcionou, o que ajustar", "Semester review: what worked, what to adjust"),
        ],
      },
      // ===== JULHO 2027 =====
      {
        year: 2027,
        monthIndex: 6,
        theme: TH("Semestre 2 e CSRF", "Semester 2 and CSRF"),
        milestone: ML(
          "FIAP semestre 2 iniciada, 3 labs de CSRF concluídos e 1 paper lido.",
          "FIAP semester 2 started, 3 CSRF labs completed and 1 paper read."
        ),
        missions: [
          M("security", "STUDY", "FIAP: iniciar semestre 2", "FIAP: start semester 2"),
          M("security", "PRACTICE", "PortSwigger: completar 3 labs de CSRF", "PortSwigger: complete 3 CSRF labs", { linkedLibraryId: "suggested-portswigger" }),
          M("english", "PRACTICE", "Ler 1 paper de segurança (abstract + intro) e resumir em inglês", "Read 1 security paper (abstract + intro) and summarize in English"),
          M("career", "RESEARCH", "Entrevista simulada com alguém da área (ou gravar e auto-avaliar)", "Mock interview with someone in the field (or record and self-assess)"),
        ],
      },
      // ===== AGOSTO 2027 =====
      {
        year: 2027,
        monthIndex: 7,
        theme: TH("Preparação AWS CP", "AWS CP prep"),
        milestone: ML(
          "Simulado AWS CP acima de 80% e threat model documentado.",
          "AWS CP mock test above 80% and threat model documented."
        ),
        missions: [
          M("cloud", "PRACTICE", "Revisar simulado AWS CP com meta de 80%+ de acerto", "Review AWS CP mock test aiming for 80%+ accuracy", { linkedLibraryId: "suggested-aws" }),
          M("security", "BUILD", "Documentar threat model + mitigações do projeto da API segura", "Document threat model + mitigations for the secure API project"),
          M("english", "PRACTICE", "Listening: 1 episódio de podcast de segurança e resumo", "Listening: 1 security podcast episode and summary"),
          M("career", "RESEARCH", "Participar de 1 evento online de cyber (meetup/OWASP)", "Attend 1 online cyber event (meetup/OWASP)"),
        ],
      },
      // ===== SETEMBRO 2027 =====
      {
        year: 2027,
        monthIndex: 8,
        theme: TH("Certificação AWS", "AWS certification"),
        milestone: ML(
          "AWS Cloud Practitioner aprovado e CV atualizado com a certificação.",
          "AWS Cloud Practitioner passed and CV updated with the certification."
        ),
        missions: [
          M("cloud", "SHIP", "Fazer exame AWS Cloud Practitioner", "Take AWS Cloud Practitioner exam", { linkedLibraryId: "suggested-aws" }),
          M("security", "STUDY", "FIAP: módulos avançados de segurança de redes", "FIAP: advanced network security modules"),
          M("english", "SHIP", "Post no LinkedIn em inglês anunciando a certificação", "LinkedIn post in English announcing the certification"),
          M("career", "REVIEW", "Atualizar CV com certificação AWS e projetos do ano", "Update CV with AWS certification and projects from the year"),
        ],
      },
      // ===== OUTUBRO 2027 =====
      {
        year: 2027,
        monthIndex: 9,
        theme: TH("Pipeline de segurança", "Security pipeline"),
        milestone: ML(
          "Pipeline de análise de vulnerabilidades funcionando e EF SET final feito.",
          "Vulnerability analysis pipeline working and final EF SET taken."
        ),
        missions: [
          M("security", "BUILD", "Construir pipeline: GitHub Actions + SAST + dependabot", "Build pipeline: GitHub Actions + SAST + dependabot"),
          M("security", "STUDY", "Estudar redes e firewall: iptables, Wireshark, TCP/IP", "Study networks and firewall: iptables, Wireshark, TCP/IP"),
          M("english", "PRACTICE", "Fazer EF SET final do ano e comparar com o inicial", "Take final EF SET of the year and compare with the initial one"),
          M("career", "RESEARCH", "Aplicar para 2-3 vagas de cyber júnior como treino", "Apply to 2-3 junior cyber openings as practice"),
        ],
      },
      // ===== NOVEMBRO 2027 =====
      {
        year: 2027,
        monthIndex: 10,
        theme: TH("SSRF e dashboard", "SSRF and dashboard"),
        milestone: ML(
          "3 labs de SSRF concluídos e dashboard de monitoramento publicado.",
          "3 SSRF labs completed and monitoring dashboard published."
        ),
        missions: [
          M("security", "PRACTICE", "PortSwigger: completar 3 labs de SSRF", "PortSwigger: complete 3 SSRF labs", { linkedLibraryId: "suggested-portswigger" }),
          M("security", "BUILD", "Projeto: dashboard de monitoramento (Grafana + Wazuh)", "Project: monitoring dashboard (Grafana + Wazuh)"),
          M("english", "PRACTICE", "Assistir 1 conferência internacional de segurança em inglês", "Watch 1 international security conference in English"),
          M("career", "RESEARCH", "Conversar com RH do estágio sobre perspectivas futuras", "Talk to internship HR about future perspectives"),
        ],
      },
      // ===== DEZEMBRO 2027 =====
      {
        year: 2027,
        monthIndex: 11,
        theme: TH("Revisão anual 2027", "2027 annual review"),
        milestone: ML(
          "Portfólio do ano consolidado com 4 projetos e plano de 2028 definido.",
          "Year portfolio consolidated with 4 projects and 2028 plan defined."
        ),
        missions: [
          M("security", "REVIEW", "Consolidar portfólio: revisar 4 projetos e documentar aprendizados", "Consolidate portfolio: review 4 projects and document learnings"),
          M("security", "STUDY", "Estudar fundamentos de SIEM e detection engineering", "Study SIEM fundamentals and detection engineering"),
          M("english", "PRACTICE", "Planejar 2028: meta CLB 7 no IELTS até julho", "Plan 2028: CLB 7 IELTS target by July"),
          M("career", "REVIEW", "Planejar transição profissional para cyber em 2028", "Plan professional transition to cyber in 2028"),
        ],
      },
      // ===== JANEIRO 2028 =====
      {
        year: 2028,
        monthIndex: 0,
        theme: TH("Francês A1 e FIAP semestre 3", "French A1 and FIAP semester 3"),
        milestone: ML(
          "Francês A1 iniciado, FIAP semestre 3 em ritmo e IELTS diagnosticado.",
          "French A1 started, FIAP semester 3 on track and IELTS diagnosed."
        ),
        missions: [
          M("french", "PRACTICE", "Iniciar francês A1: instalar app + fazer 5 aulas", "Start French A1: install app + take 5 lessons"),
          M("security", "STUDY", "FIAP: iniciar semestre 3", "FIAP: start semester 3"),
          M("security", "PRACTICE", "PortSwigger: completar 3 labs de XXE", "PortSwigger: complete 3 XXE labs", { linkedLibraryId: "suggested-portswigger" }),
          M("english", "PRACTICE", "IELTS: fazer simulado completo e diagnosticar bandas", "IELTS: take a full mock test and diagnose bands"),
        ],
      },
      // ===== FEVEREIRO 2028 =====
      {
        year: 2028,
        monthIndex: 1,
        theme: TH("Francês A1 e labs avançados", "French A1 and advanced labs"),
        milestone: ML(
          "Francês A1 consolidado e primeiro projeto de security tool entregue.",
          "French A1 consolidated and first security tool project delivered."
        ),
        missions: [
          M("french", "PRACTICE", "Completar nível A1 (5 aulas/semana)", "Complete A1 level (5 lessons/week)"),
          M("security", "PRACTICE", "PortSwigger: completar 3 labs de SSRF avançado", "PortSwigger: complete 3 advanced SSRF labs", { linkedLibraryId: "suggested-portswigger" }),
          M("security", "BUILD", "Projeto: scanner de vulnerabilidades em API com autenticação", "Project: vulnerability scanner in authenticated API"),
          M("english", "PRACTICE", "IELTS: focar em Writing Task 2 (3 essays)", "IELTS: focus on Writing Task 2 (3 essays)"),
        ],
      },
      // ===== MARÇO 2028 =====
      {
        year: 2028,
        monthIndex: 2,
        theme: TH("Francês A2 e CLI de segurança", "French A2 and security CLI"),
        milestone: ML(
          "Francês A2 iniciado e ferramenta CLI de segurança publicada.",
          "French A2 started and security CLI tool published."
        ),
        missions: [
          M("french", "PRACTICE", "Iniciar nível A2 com foco em listening", "Start A2 level focusing on listening"),
          M("security", "BUILD", "Construir security tool CLI (ex.: detector de headers de segurança)", "Build security CLI tool (e.g.: security headers detector)"),
          M("english", "PRACTICE", "IELTS: simulado completo (meta CLB 7)", "IELTS: full mock test (target CLB 7)"),
          M("career", "REVIEW", "Atualizar CV com foco em cyber e 2 projetos do ano", "Update CV with cyber focus and 2 projects from the year"),
        ],
      },
      // ===== ABRIL 2028 =====
      {
        year: 2028,
        monthIndex: 3,
        theme: TH("IELTS agendado e francês A2", "IELTS scheduled and French A2"),
        milestone: ML(
          "IELTS agendado para maio/junho e relatório de pentest publicado.",
          "IELTS scheduled for May/June and pentest report published."
        ),
        missions: [
          M("english", "SHIP", "Agendar IELTS para maio/junho", "Schedule IELTS for May/June"),
          M("french", "PRACTICE", "Continuar A2 com foco em listening e vocabulário técnico", "Continue A2 focusing on listening and technical vocabulary"),
          M("security", "STUDY", "FIAP: módulos avançados de segurança de aplicações", "FIAP: advanced application security modules"),
          M("security", "BUILD", "Projeto: relatório de pentest em aplicação própria", "Project: pentest report on own application"),
        ],
      },
      // ===== MAIO 2028 =====
      {
        year: 2028,
        monthIndex: 4,
        theme: TH("Fazer IELTS", "Take IELTS"),
        milestone: ML(
          "IELTS realizado e 5 candidaturas ativas em cyber júnior.",
          "IELTS taken and 5 active applications for junior cyber."
        ),
        missions: [
          M("english", "SHIP", "Fazer IELTS (meta CLB 7 em todas as bandas)", "Take IELTS (target CLB 7 in all bands)"),
          M("french", "PRACTICE", "Continuar A2 com foco em speaking", "Continue A2 focusing on speaking"),
          M("security", "PRACTICE", "PortSwigger: completar 3 labs de CSRF avançado", "PortSwigger: complete 3 advanced CSRF labs", { linkedLibraryId: "suggested-portswigger" }),
          M("career", "SHIP", "Aplicar para 5 vagas de cyber júnior reais", "Apply to 5 real junior cyber openings"),
        ],
      },
      // ===== JUNHO 2028 =====
      {
        year: 2028,
        monthIndex: 5,
        theme: TH("Resultado IELTS e francês B1", "IELTS result and French B1"),
        milestone: ML(
          "Resultado do IELTS recebido (meta CLB 7+) e francês B1 iniciado.",
          "IELTS result received (target CLB 7+) and French B1 started."
        ),
        missions: [
          M("english", "REVIEW", "Receber resultado IELTS, planejar retake se necessário", "Receive IELTS result, plan retake if needed"),
          M("french", "PRACTICE", "Iniciar B1 com foco em conversação", "Start B1 focusing on conversation"),
          M("cloud", "STUDY", "AWS Skill Builder: iniciar curso Security Specialty", "AWS Skill Builder: start Security Specialty course", { linkedLibraryId: "suggested-aws" }),
          M("career", "SHIP", "Publicar 2 artigos técnicos no LinkedIn sobre o portfólio", "Publish 2 technical articles on LinkedIn about the portfolio"),
        ],
      },
      // ===== JULHO 2028 =====
      {
        year: 2028,
        monthIndex: 6,
        theme: TH("AWS Security Specialty", "AWS Security Specialty"),
        milestone: ML(
          "Curso AWS Security Specialty concluído e projeto de monitoramento cloud iniciado.",
          "AWS Security Specialty course completed and cloud monitoring project started."
        ),
        missions: [
          M("cloud", "STUDY", "AWS Skill Builder: concluir Security Specialty", "AWS Skill Builder: complete Security Specialty", { linkedLibraryId: "suggested-aws" }),
          M("security", "BUILD", "Projeto: monitoramento cloud com CloudTrail + GuardDuty em sandbox", "Project: cloud monitoring with CloudTrail + GuardDuty in sandbox"),
          M("french", "PRACTICE", "Continuar B1 com foco em escrita", "Continue B1 focusing on writing"),
          M("career", "RESEARCH", "Network: falar com 3 profissionais de cyber no LinkedIn", "Network: talk to 3 cyber professionals on LinkedIn"),
        ],
      },
      // ===== AGOSTO 2028 =====
      {
        year: 2028,
        monthIndex: 7,
        theme: TH("AWS Security e FIAP fim", "AWS Security and FIAP final"),
        milestone: ML(
          "Exame AWS Security Specialty agendado para outubro e efetivação/transição discutida.",
          "AWS Security Specialty exam scheduled for October and permanent role/transition discussed."
        ),
        missions: [
          M("cloud", "SHIP", "Agendar AWS Security Specialty para outubro", "Schedule AWS Security Specialty for October", { linkedLibraryId: "suggested-aws" }),
          M("french", "PRACTICE", "Continuar B1 com foco em leitura técnica", "Continue B1 focusing on technical reading"),
          M("english", "PRACTICE", "Manter nível: 2h/semana de prática contínua", "Maintain level: 2h/week of continuous practice"),
          M("career", "RESEARCH", "Conversar com RH sobre efetivação ou transição para cyber", "Talk to HR about permanent role or cyber transition"),
        ],
      },
      // ===== SETEMBRO 2028 =====
      {
        year: 2028,
        monthIndex: 8,
        theme: TH("Job hunting ativo", "Active job hunting"),
        milestone: ML(
          "10+ candidaturas em cyber e entrevistas em inglês preparadas.",
          "10+ cyber applications and English interviews prepared."
        ),
        missions: [
          M("career", "SHIP", "Aplicar para 10 vagas de cyber júnior", "Apply to 10 junior cyber openings"),
          M("security", "STUDY", "FIAP: módulos finais de governança e compliance", "FIAP: final governance and compliance modules"),
          M("french", "PRACTICE", "Continuar B1 com foco em compreensão oral", "Continue B1 focusing on listening comprehension"),
          M("english", "PRACTICE", "Preparar 30 perguntas de entrevista em inglês", "Prepare 30 interview questions in English"),
        ],
      },
      // ===== OUTUBRO 2028 =====
      {
        year: 2028,
        monthIndex: 9,
        theme: TH("AWS Security aprovada e entrevistas", "AWS Security passed and interviews"),
        milestone: ML(
          "AWS Security Specialty aprovada e pitch de 2 minutos em inglês pronto.",
          "AWS Security Specialty passed and 2-minute English pitch ready."
        ),
        missions: [
          M("cloud", "SHIP", "Fazer AWS Security Specialty (meta: passar)", "Take AWS Security Specialty (target: pass)", { linkedLibraryId: "suggested-aws" }),
          M("french", "PRACTICE", "Continuar B1 com foco em produção oral", "Continue B1 focusing on oral production"),
          M("english", "PRACTICE", "Preparar pitch de 2 min em inglês sobre a trajetória", "Prepare 2-minute English pitch about the journey"),
          M("career", "RESEARCH", "Entrevistas de cyber em andamento", "Cyber interviews in progress"),
        ],
      },
      // ===== NOVEMBRO 2028 =====
      {
        year: 2028,
        monthIndex: 10,
        theme: TH("Transição profissional", "Professional transition"),
        milestone: ML(
          "Oferta de cyber júnior aceita ou efetivação estratégica confirmada.",
          "Junior cyber offer accepted or strategic permanent role confirmed."
        ),
        missions: [
          M("career", "SHIP", "Decidir carreira: aceitar a melhor oferta de cyber", "Decide career: accept the best cyber offer"),
          M("french", "PRACTICE", "Iniciar B2 com foco em fluência", "Start B2 focusing on fluency"),
          M("security", "STUDY", "Estudar MITRE ATT&CK framework", "Study MITRE ATT&CK framework"),
          M("english", "PRACTICE", "Manter prática com podcasts de segurança", "Maintain practice with security podcasts"),
        ],
      },
      // ===== DEZEMBRO 2028 =====
      {
        year: 2028,
        monthIndex: 11,
        theme: TH("Formatura e revisão 2028", "Graduation and 2028 review"),
        milestone: ML(
          "FIAP concluída, francês B2 iniciado e empregada em cyber.",
          "FIAP completed, French B2 started and employed in cyber."
        ),
        missions: [
          M("security", "REVIEW", "Formatura FIAP + consolidar portfólio de 2028", "FIAP graduation + consolidate 2028 portfolio"),
          M("french", "PRACTICE", "Continuar B2 com foco em vocabulário profissional", "Continue B2 focusing on professional vocabulary"),
          M("english", "REVIEW", "Planejar 2029: metas de francês e estabilização na carreira cyber", "Plan 2029: French goals and stabilization in cyber career"),
          M("career", "REVIEW", "Planejar 2029: alinhar experiência à NOC 21220 com evidências", "Plan 2029: align experience to NOC 21220 with evidence"),
        ],
      },
    ],
  },

  // ------------------------------------------------------------
  // FASE 2 — 2029-2030 — EXPERIÊNCIA QUALIFICADA + FRANCÊS NCLC 7
  // ------------------------------------------------------------
  {
    id: 2,
    startYear: 2029,
    endYear: 2030,
    years: "2029–2030",
    active: false,
    detailLevel: "quarterly",
    strategy: {
      pt: "Acumular 2+ anos em funções alinhadas à NOC 21220 e chegar ao francês NCLC 7 (TEF).",
      en: "Accumulate 2+ years in NOC 21220-aligned roles and reach French NCLC 7 (TEF).",
    },
    title: { pt: "Experiência e francês NCLC 7", en: "Experience and French NCLC 7" },
    description: {
      pt: "Estabilizar na carreira cyber, documentar tarefas alinhadas à NOC 21220, escolher especialização e atingir NCLC 7 em francês (porta da categoria francófona do Express Entry).",
      en: "Stabilize in cyber career, document NOC 21220-aligned tasks, choose specialization and reach French NCLC 7 (French Express Entry category door).",
    },
    quarters: [
      // Q1 2029
      {
        year: 2029, quarter: 1,
        theme: TH("Estabilização em cyber e francês B2", "Stabilization in cyber and French B2"),
        milestone: ML("3 meses em cyber com tarefas alinhadas à NOC 21220 documentadas e francês B2 consolidado.", "3 months in cyber with NOC 21220-aligned tasks documented and French B2 consolidated."),
        missionsByMonth: [
          [
            M("career", "SHIP", "Primeiros 90 dias na vaga cyber: documentar tarefas alinhadas à NOC 21220", "First 90 days in cyber role: document NOC 21220-aligned tasks"),
            M("french", "PRACTICE", "Consolidar B2 com foco em compreensão oral", "Consolidate B2 focusing on listening comprehension"),
          ],
          [
            M("security", "STUDY", "Escolher especialização: AppSec ou Cloud Security (comparar trilhas)", "Choose specialization: AppSec or Cloud Security (compare paths)"),
            M("english", "PRACTICE", "Manter CLB 7+ com 2h/semana", "Maintain CLB 7+ with 2h/week"),
          ],
          [
            M("french", "PRACTICE", "Iniciar preparação para TEF (formato e tipos de tarefa)", "Start TEF preparation (format and task types)"),
            M("career", "BUILD", "Criar planilha de evidências NOC 21220 (projetos, tarefas, resultados)", "Create NOC 21220 evidence spreadsheet (projects, tasks, results)"),
          ],
        ],
      },
      // Q2 2029
      {
        year: 2029, quarter: 2,
        theme: TH("Especialização e simulado TEF", "Specialization and TEF mock"),
        milestone: ML("Especialização escolhida, projeto publicado e TEF simulado concluído.", "Specialization chosen, project published and TEF mock completed."),
        missionsByMonth: [
          [
            M("security", "BUILD", "Projeto de especialização: 1 entrega real (AppSec ou Cloud Security)", "Specialization project: 1 real deliverable (AppSec or Cloud Security)"),
            M("french", "PRACTICE", "Simulado TEF completo (todas as seções)", "Full TEF mock (all sections)"),
          ],
          [
            M("security", "SHIP", "Publicar projeto de especialização (repo + README + post)", "Publish specialization project (repo + README + post)"),
            M("career", "RESEARCH", "Mapear 10 empresas canadenses alinhadas à especialização", "Map 10 Canadian companies aligned with the specialization"),
          ],
          [
            M("french", "PRACTICE", "Reforçar pontos fracos do simulado TEF", "Strengthen weak points from TEF mock"),
            M("english", "PRACTICE", "IELTS simulado para confirmar CLB 7+", "IELTS mock to confirm CLB 7+"),
          ],
        ],
      },
      // Q3 2029
      {
        year: 2029, quarter: 3,
        theme: TH("TEF e labs avançados", "TEF and advanced labs"),
        milestone: ML("TEF realizado com NCLC 7 estimado e labs avançados da especialização concluídos.", "TEF taken with estimated NCLC 7 and advanced specialization labs completed."),
        missionsByMonth: [
          [
            M("french", "SHIP", "Fazer TEF (meta: NCLC 7 em todas as competências)", "Take TEF (target: NCLC 7 in all competencies)"),
            M("security", "PRACTICE", "PortSwigger: 3 labs da especialização escolhida", "PortSwigger: 3 labs from chosen specialization", { linkedLibraryId: "suggested-portswigger" }),
          ],
          [
            M("security", "STUDY", "Aprofundar em 1 framework da especialização (ex.: NIST, CIS)", "Go deeper into 1 specialization framework (e.g.: NIST, CIS)"),
            M("career", "BUILD", "Atualizar LinkedIn e CV com foco em cyber sênior", "Update LinkedIn and CV with senior cyber focus"),
          ],
          [
            M("french", "PRACTICE", "Manter NCLC 7+ com prática semanal", "Maintain NCLC 7+ with weekly practice"),
            M("security", "SHIP", "Publicar 1 artigo técnico sobre a especialização", "Publish 1 technical article about the specialization"),
          ],
        ],
      },
      // Q4 2029
      {
        year: 2029, quarter: 4,
        theme: TH("Revisão e planejamento 2030", "Review and 2030 planning"),
        milestone: ML("1 ano completo em cyber, NCLC 7 confirmado e 2030 planejado.", "1 full year in cyber, NCLC 7 confirmed and 2030 planned."),
        missionsByMonth: [
          [
            M("career", "REVIEW", "Revisar alinhamento NOC 21220 e planejar 2030", "Review NOC 21220 alignment and plan 2030"),
            M("french", "PRACTICE", "Manter NCLC 7+ com conversação semanal", "Maintain NCLC 7+ with weekly conversation"),
          ],
          [
            M("security", "BUILD", "Projeto: aplicar 1 framework da especialização em sistema real", "Project: apply 1 specialization framework in a real system"),
            M("english", "PRACTICE", "IELTS simulado para confirmar CLB 8", "IELTS mock to confirm CLB 8"),
          ],
          [
            M("career", "SHIP", "Revisar plano de imigração e próximos marcos", "Review immigration plan and upcoming milestones"),
            M("french", "PRACTICE", "Manter com podcasts e leitura", "Maintain with podcasts and reading"),
          ],
        ],
      },
      // Q1 2030
      {
        year: 2030, quarter: 1,
        theme: TH("Consolidação da experiência", "Experience consolidation"),
        milestone: ML("18 meses em cyber, 2 projetos publicados e evidências NOC 21220 organizadas.", "18 months in cyber, 2 projects published and NOC 21220 evidence organized."),
        missionsByMonth: [
          [
            M("career", "BUILD", "Documentar evidências NOC 21220 (job description + resultados)", "Document NOC 21220 evidence (job description + results)"),
            M("security", "BUILD", "Projeto: threat modeling em sistema real", "Project: threat modeling in a real system"),
          ],
          [
            M("french", "PRACTICE", "Manter NCLC 7+ com 1-2h/semana", "Maintain NCLC 7+ with 1-2h/week"),
            M("english", "PRACTICE", "IELTS simulado para confirmar CLB 8", "IELTS mock to confirm CLB 8"),
          ],
          [
            M("security", "PRACTICE", "Labs avançados da especialização", "Advanced specialization labs"),
            M("career", "REVIEW", "Revisar alinhamento de carreira e próximos marcos", "Review career alignment and upcoming milestones"),
          ],
        ],
      },
      // Q2 2030
      {
        year: 2030, quarter: 2,
        theme: TH("ECA e IELTS", "ECA and IELTS"),
        milestone: ML("ECA concluída e IELTS CLB 8+ confirmado.", "ECA completed and IELTS CLB 8+ confirmed."),
        missionsByMonth: [
          [
            M("immigration", "BUILD", "Solicitar ECA (WES) do tecnólogo FIAP", "Request ECA (WES) for the FIAP degree"),
            M("english", "SHIP", "Fazer IELTS final (meta CLB 8)", "Take final IELTS (target CLB 8)"),
          ],
          [
            M("french", "PRACTICE", "Manter NCLC 7+ com prática semanal", "Maintain NCLC 7+ with weekly practice"),
            M("security", "SHIP", "Publicar artigo técnico da especialização", "Publish technical article of the specialization"),
          ],
          [
            M("career", "RESEARCH", "Mapear 10 empresas no Canadá com vagas de cyber", "Map 10 Canadian companies with cyber openings"),
            M("immigration", "RESEARCH", "Estudar PNP Tech: BC, Alberta, Saskatchewan", "Study PNP Tech: BC, Alberta, Saskatchewan"),
          ],
        ],
      },
      // Q3 2030
      {
        year: 2030, quarter: 3,
        theme: TH("Express Entry profile", "Express Entry profile"),
        milestone: ML("Profile Express Entry submetido (FSW + categoria francófona).", "Express Entry profile submitted (FSW + French category)."),
        missionsByMonth: [
          [
            M("immigration", "SHIP", "Criar profile Express Entry (FSW + categoria francófona)", "Create Express Entry profile (FSW + French category)"),
            M("french", "PRACTICE", "Manter NCLC 7+", "Maintain NCLC 7+"),
          ],
          [
            M("career", "SHIP", "Aplicar para 5 vagas canadenses (remoto/relocation)", "Apply to 5 Canadian openings (remote/relocation)"),
            M("english", "PRACTICE", "Manter CLB 8 com 2h/semana", "Maintain CLB 8 with 2h/week"),
          ],
          [
            M("immigration", "REVIEW", "Revisar cronograma Express Entry e próximos draws", "Review Express Entry timeline and next draws"),
            M("security", "PRACTICE", "Labs avançados para manter proficiência", "Advanced labs to maintain proficiency"),
          ],
        ],
      },
      // Q4 2030
      {
        year: 2030, quarter: 4,
        theme: TH("Job search e PNP research", "Job search and PNP research"),
        milestone: ML("5+ aplicações no Canadá e plano de PNP concluído.", "5+ applications in Canada and PNP plan completed."),
        missionsByMonth: [
          [
            M("career", "RESEARCH", "Pesquisar BC PNP Tech, Alberta Accelerated Tech", "Research BC PNP Tech, Alberta Accelerated Tech"),
            M("career", "SHIP", "Aplicar para 5 vagas canadenses", "Apply to 5 Canadian openings"),
          ],
          [
            M("french", "PRACTICE", "Manter NCLC 7+ com prática semanal", "Maintain NCLC 7+ with weekly practice"),
            M("english", "PRACTICE", "Manter CLB 8 com prática contínua", "Maintain CLB 8 with continuous practice"),
          ],
          [
            M("immigration", "REVIEW", "Revisar elegibilidade PNP Tech com especialização", "Review PNP Tech eligibility with specialization"),
            M("security", "SHIP", "Publicar artigo técnico de fim de ano", "Publish technical article of end of year"),
          ],
        ],
      },
    ],
  },

  // ------------------------------------------------------------
  // FASE 3 — 2031-2032 — EXPRESS ENTRY, PNP E PR
  // ------------------------------------------------------------
  {
    id: 3,
    startYear: 2031,
    endYear: 2032,
    years: "2031–2032",
    active: false,
    detailLevel: "quarterly",
    strategy: {
      pt: "Receber ITA no Express Entry (categoria francófona) ou PNP Tech e concluir o PR antes de 2033.",
      en: "Receive ITA through Express Entry (French category) or PNP Tech and complete PR before 2033.",
    },
    title: { pt: "Express Entry, PNP e PR", en: "Express Entry, PNP and PR" },
    description: {
      pt: "Acompanhar draws, job search canadense, receber ITA, fazer medical exams e receber a confirmação de PR até o fim de 2032.",
      en: "Track draws, Canadian job search, receive ITA, do medical exams and receive PR confirmation by the end of 2032.",
    },
    quarters: [
      {
        year: 2031, quarter: 1,
        theme: TH("Express Entry ativo", "Active Express Entry"),
        milestone: ML("Profile ativo e draws de categoria francófona sendo acompanhados.", "Active profile and French category draws being tracked."),
        missionsByMonth: [
          [
            M("immigration", "RESEARCH", "Acompanhar draws Express Entry (categoria francófona)", "Track Express Entry draws (French category)"),
            M("french", "PRACTICE", "Manter NCLC 7+", "Maintain NCLC 7+"),
          ],
          [
            M("career", "SHIP", "Aplicar para 5 vagas canadenses", "Apply to 5 Canadian openings"),
            M("english", "PRACTICE", "Manter CLB 8", "Maintain CLB 8"),
          ],
          [
            M("immigration", "REVIEW", "Revisar score CRS e estratégia de melhoria", "Review CRS score and improvement strategy"),
            M("security", "PRACTICE", "Manter proficiência técnica", "Maintain technical proficiency"),
          ],
        ],
      },
      {
        year: 2031, quarter: 2,
        theme: TH("Job search e PNP", "Job search and PNP"),
        milestone: ML("Oferta canadense ou PNP em andamento.", "Canadian offer or PNP in progress."),
        missionsByMonth: [
          [
            M("career", "SHIP", "Aplicar para 10 vagas canadenses", "Apply to 10 Canadian openings"),
            M("french", "PRACTICE", "Manter NCLC 7+", "Maintain NCLC 7+"),
          ],
          [
            M("immigration", "RESEARCH", "Avaliar PNP streams com demanda de cyber", "Evaluate PNP streams with cyber demand"),
            M("english", "PRACTICE", "Preparar entrevistas técnicas em inglês", "Prepare technical interviews in English"),
          ],
          [
            M("career", "SHIP", "Preparar pitch de 5 min sobre trajetória e especialização", "Prepare 5-min pitch on journey and specialization"),
            M("security", "SHIP", "Publicar 1 artigo técnico em inglês", "Publish 1 technical article in English"),
          ],
        ],
      },
      {
        year: 2031, quarter: 3,
        theme: TH("ITA target", "ITA target"),
        milestone: ML("ITA recebida (meta) e PR application submetida se aplicável.", "ITA received (target) and PR application submitted if applicable."),
        missionsByMonth: [
          [
            M("immigration", "SHIP", "Submeter PR application se ITA chegar", "Submit PR application if ITA arrives"),
            M("french", "PRACTICE", "Manter NCLC 7+", "Maintain NCLC 7+"),
          ],
          [
            M("english", "PRACTICE", "Manter CLB 8", "Maintain CLB 8"),
            M("security", "REVIEW", "Aprofundar em tendências (AI/ML security, zero trust)", "Go deeper into trends (AI/ML security, zero trust)"),
          ],
          [
            M("immigration", "REVIEW", "Revisar cronograma do PR e próximos passos", "Review PR timeline and next steps"),
            M("career", "PRACTICE", "Manter networking com empresas canadenses", "Maintain networking with Canadian companies"),
          ],
        ],
      },
      {
        year: 2031, quarter: 4,
        theme: TH("Documentação PR", "PR documentation"),
        milestone: ML("Documentação PR completa (policial, médico, comprovantes).", "PR documentation complete (police, medical, proofs)."),
        missionsByMonth: [
          [
            M("immigration", "BUILD", "Reunir documentos: policial, comprovantes de experiência", "Gather documents: police, work experience proofs"),
            M("french", "PRACTICE", "Manter NCLC 7+", "Maintain NCLC 7+"),
          ],
          [
            M("immigration", "BUILD", "Realizar medical exams (painel IRCC)", "Complete medical exams (IRCC panel)"),
            M("english", "PRACTICE", "Manter CLB 8", "Maintain CLB 8"),
          ],
          [
            M("immigration", "REVIEW", "Revisar status do PR application", "Review PR application status"),
            M("career", "SHIP", "Atualizar portfólio e LinkedIn com foco Canadá", "Update portfolio and LinkedIn with Canada focus"),
          ],
        ],
      },
      {
        year: 2032, quarter: 1,
        theme: TH("Background check", "Background check"),
        milestone: ML("Background check concluído e docs complementares enviados.", "Background check completed and complementary docs sent."),
        missionsByMonth: [
          [
            M("immigration", "BUILD", "Acompanhar background check", "Track background check"),
            M("french", "PRACTICE", "Manter NCLC 7+", "Maintain NCLC 7+"),
          ],
          [
            M("immigration", "SHIP", "Complementar docs se solicitado", "Complete docs if requested"),
            M("english", "PRACTICE", "Manter CLB 8", "Maintain CLB 8"),
          ],
          [
            M("career", "RESEARCH", "Pesquisar cidades canadenses (custo, mercado cyber)", "Research Canadian cities (cost, cyber market)"),
            M("security", "PRACTICE", "Manter proficiência com labs", "Maintain proficiency with labs"),
          ],
        ],
      },
      {
        year: 2032, quarter: 2,
        theme: TH("Aguardando PR", "Awaiting PR"),
        milestone: ML("PR em processamento final e preparação de landing iniciada.", "PR in final processing and landing preparation started."),
        missionsByMonth: [
          [
            M("immigration", "REVIEW", "Revisar status do PR", "Review PR status"),
            M("french", "PRACTICE", "Manter NCLC 7+", "Maintain NCLC 7+"),
          ],
          [
            M("career", "RESEARCH", "Pesquisar moradia e custo de vida na cidade escolhida", "Research housing and cost of living in chosen city"),
            M("english", "PRACTICE", "Manter CLB 8", "Maintain CLB 8"),
          ],
          [
            M("career", "SHIP", "Iniciar networking com empresas da cidade escolhida", "Start networking with companies in chosen city"),
            M("security", "SHIP", "Atualizar portfólio para o mercado canadense", "Update portfolio for the Canadian market"),
          ],
        ],
      },
      {
        year: 2032, quarter: 3,
        theme: TH("PR approval target", "PR approval target"),
        milestone: ML("PR aprovada (meta) e CoPR recebido.", "PR approved (target) and CoPR received."),
        missionsByMonth: [
          [
            M("immigration", "SHIP", "Receber CoPR e planejar landing", "Receive CoPR and plan landing"),
            M("french", "PRACTICE", "Manter NCLC 7+", "Maintain NCLC 7+"),
          ],
          [
            M("immigration", "BUILD", "Comprar passagem e organizar documentação de chegada", "Buy ticket and organize arrival documentation"),
            M("english", "PRACTICE", "Manter CLB 8", "Maintain CLB 8"),
          ],
          [
            M("career", "RESEARCH", "Mapear mercado de trabalho na cidade escolhida", "Map job market in chosen city"),
            M("security", "PRACTICE", "Estudar regulações canadenses de segurança (PIPEDA)", "Study Canadian security regulations (PIPEDA)"),
          ],
        ],
      },
      {
        year: 2032, quarter: 4,
        theme: TH("Preparação landing", "Landing preparation"),
        milestone: ML("Preparação completa para chegada em 2033.", "Complete preparation for 2033 arrival."),
        missionsByMonth: [
          [
            M("immigration", "BUILD", "Reunir documentos finais para landing", "Gather final landing documents"),
            M("french", "PRACTICE", "Manter NCLC 7+", "Maintain NCLC 7+"),
          ],
          [
            M("career", "SHIP", "Aplicar para 10 vagas canadenses com data de início em 2033", "Apply to 10 Canadian openings starting in 2033"),
            M("english", "PRACTICE", "Manter CLB 8", "Maintain CLB 8"),
          ],
          [
            M("immigration", "REVIEW", "Revisar checklist final de chegada", "Review final arrival checklist"),
            M("career", "SHIP", "Publicar post de despedida e chegada no LinkedIn", "Publish farewell and arrival post on LinkedIn"),
          ],
        ],
      },
    ],
  },

  // ------------------------------------------------------------
  // FASE 4 — 2033 — LANDING E PRIMEIRO EMPREGO CANADENSE
  // ------------------------------------------------------------
  {
    id: 4,
    startYear: 2033,
    endYear: 2033,
    years: "2033",
    active: false,
    detailLevel: "quarterly",
    strategy: {
      pt: "Ativar PR, SIN, health card, encontrar o primeiro emprego canadense em cyber.",
      en: "Activate PR, SIN, health card, find the first Canadian cyber job.",
    },
    title: { pt: "Chegada e primeiro emprego no Canadá", en: "Arrival and first Canadian job" },
    description: {
      pt: "Logística de chegada, primeiros documentos, busca ativa de emprego e estabilização no primeiro emprego canadense em cyber.",
      en: "Arrival logistics, first documents, active job search and stabilization in the first Canadian cyber job.",
    },
    quarters: [
      {
        year: 2033, quarter: 1,
        theme: TH("Chegada e documentos", "Arrival and documents"),
        milestone: ML("PR card, SIN, health card e conta bancária ativos.", "PR card, SIN, health card and bank account active."),
        missionsByMonth: [
          [
            M("immigration", "SHIP", "Chegar ao Canadá e ativar PR card no aeroporto", "Arrive in Canada and activate PR card at the airport"),
            M("immigration", "BUILD", "Solicitar SIN no Service Canada", "Apply for SIN at Service Canada"),
          ],
          [
            M("immigration", "BUILD", "Solicitar health card provincial", "Apply for provincial health card"),
            M("career", "BUILD", "Abrir conta bancária e configurar celular canadense", "Open bank account and set up Canadian phone"),
          ],
          [
            M("career", "BUILD", "Alugar moradia temporária e planejar moradia definitiva", "Rent temporary housing and plan permanent housing"),
            M("english", "PRACTICE", "Praticar inglês local (sotaques, gírias)", "Practice local English (accents, slang)"),
          ],
        ],
      },
      {
        year: 2033, quarter: 2,
        theme: TH("Job search ativo", "Active job search"),
        milestone: ML("15+ aplicações no Canadá e 3+ entrevistas realizadas.", "15+ applications in Canada and 3+ interviews completed."),
        missionsByMonth: [
          [
            M("career", "SHIP", "Aplicar para 15 vagas de cyber no Canadá", "Apply to 15 cyber openings in Canada"),
            M("french", "PRACTICE", "Manter NCLC 7+ com prática local", "Maintain NCLC 7+ with local practice"),
          ],
          [
            M("career", "BUILD", "Networking: 5 eventos locais de cyber", "Networking: 5 local cyber events"),
            M("english", "PRACTICE", "Preparar entrevistas comportamentais em inglês", "Prepare behavioral interviews in English"),
          ],
          [
            M("career", "RESEARCH", "Pesquisar salários de cyber na região", "Research cyber salaries in the region"),
            M("security", "REVIEW", "Revisar portfólio e ajustar para o mercado local", "Review portfolio and adjust for local market"),
          ],
        ],
      },
      {
        year: 2033, quarter: 3,
        theme: TH("Primeiro emprego canadense", "First Canadian job"),
        milestone: ML("Oferta canadense aceita em cyber.", "Canadian cyber offer accepted."),
        missionsByMonth: [
          [
            M("career", "SHIP", "Aceitar primeira oferta de cyber no Canadá", "Accept first cyber offer in Canada"),
            M("french", "PRACTICE", "Manter NCLC 7+", "Maintain NCLC 7+"),
          ],
          [
            M("career", "BUILD", "Onboarding: primeiros 30 dias documentados", "Onboarding: first 30 days documented"),
            M("english", "PRACTICE", "Manter CLB 8", "Maintain CLB 8"),
          ],
          [
            M("career", "BUILD", "Primeiros 60 dias: primeiras entregas registradas", "First 60 days: first deliveries recorded"),
            M("security", "PRACTICE", "Adaptar práticas ao contexto canadense (PIPEDA)", "Adapt practices to Canadian context (PIPEDA)"),
          ],
        ],
      },
      {
        year: 2033, quarter: 4,
        theme: TH("Consolidação", "Consolidation"),
        milestone: ML("6 meses no Canadá com emprego estável e plano de 2034 definido.", "6 months in Canada with stable job and 2034 plan defined."),
        missionsByMonth: [
          [
            M("career", "REVIEW", "Consolidar aprendizados dos primeiros meses", "Consolidate learnings from first months"),
            M("french", "PRACTICE", "Manter NCLC 7+", "Maintain NCLC 7+"),
          ],
          [
            M("career", "BUILD", "Planejar 2034: especialização formal ou certificação", "Plan 2034: formal specialization or certification"),
            M("english", "PRACTICE", "Manter CLB 8", "Maintain CLB 8"),
          ],
          [
            M("study", "RESEARCH", "Pesquisar colleges/especializações alinhadas à carreira", "Research colleges/specializations aligned with career"),
            M("security", "SHIP", "Publicar balanço do primeiro ano no LinkedIn", "Publish first-year balance on LinkedIn"),
          ],
        ],
      },
    ],
  },

  // ------------------------------------------------------------
  // FASE 5 — 2034-2035 — DESENVOLVIMENTO NO CANADÁ
  // ------------------------------------------------------------
  {
    id: 5,
    startYear: 2034,
    endYear: 2035,
    years: "2034–2035",
    active: false,
    detailLevel: "annual",
    strategy: {
      pt: "Consolidar carreira, fazer especialização/college e preparar cidadania (3 anos pós-PR = 2036).",
      en: "Consolidate career, do specialization/college and prepare citizenship (3 years post-PR = 2036).",
    },
    title: { pt: "Desenvolvimento no Canadá", en: "Development in Canada" },
    description: {
      pt: "Consolidação profissional, especialização formal (college) e preparação para a cidadania canadense em 2036.",
      en: "Professional consolidation, formal specialization (college) and preparation for Canadian citizenship in 2036.",
    },
    yearBlocks: [
      {
        year: 2034,
        theme: TH("Consolidação profissional e escolha de especialização", "Professional consolidation and specialization choice"),
        semester1: {
          milestone: ML("Avaliar especialização formal (college/certificação) e consolidar carreira.", "Evaluate formal specialization (college/certification) and consolidate career."),
        },
        semester2: {
          milestone: ML("Iniciar college/especialização se escolhido, ou consolidação em cyber sênior.", "Start college/specialization if chosen, or consolidation in senior cyber."),
        },
        rotatingMissions: [
          M("study", "RESEARCH", "Pesquisar colleges/especializações alinhadas à carreira", "Research colleges/specializations aligned with career"),
          M("study", "BUILD", "Iniciar aplicação para college/especialização", "Start application for college/specialization"),
          M("career", "SHIP", "Assumir responsabilidade técnica maior no trabalho", "Take on greater technical responsibility at work"),
          M("security", "STUDY", "Estudar tendências avançadas de cyber (AI security, zero trust)", "Study advanced cyber trends (AI security, zero trust)"),
          M("english", "PRACTICE", "Manter CLB 8 com prática semanal", "Maintain CLB 8 with weekly practice"),
          M("french", "PRACTICE", "Manter NCLC 7+ com prática semanal", "Maintain NCLC 7+ with weekly practice"),
          M("career", "BUILD", "Networking: 5 eventos locais de cyber", "Networking: 5 local cyber events"),
          M("security", "BUILD", "Projeto pessoal alinhado à especialização", "Personal project aligned with specialization"),
          M("career", "REVIEW", "Revisar progresso profissional e ajustar plano", "Review professional progress and adjust plan"),
          M("immigration", "RESEARCH", "Pesquisar requisitos de cidadania canadense (2036)", "Research Canadian citizenship requirements (2036)"),
        ],
      },
      {
        year: 2035,
        theme: TH("Especialização e preparação para cidadania", "Specialization and citizenship preparation"),
        semester1: {
          milestone: ML("Primeiro ano de especialização/college concluído ou consolidação em cyber sênior.", "First year of specialization/college completed or consolidation in senior cyber."),
        },
        semester2: {
          milestone: ML("Preparação para cidadania (3 anos pós-PR = 2036) e balanço da trajetória.", "Citizenship preparation (3 years post-PR = 2036) and journey balance."),
        },
        rotatingMissions: [
          M("study", "PRACTICE", "Avançar em college/especialização", "Advance in college/specialization"),
          M("study", "SHIP", "Concluir módulos/certificações da especialização", "Complete specialization modules/certifications"),
          M("career", "SHIP", "Assumir projeto de maior impacto no trabalho", "Take on higher-impact project at work"),
          M("security", "REVIEW", "Revisar portfólio e atualizar com conquistas no Canadá", "Review portfolio and update with Canadian achievements"),
          M("english", "PRACTICE", "Manter CLB 8+ com prática semanal", "Maintain CLB 8+ with weekly practice"),
          M("french", "PRACTICE", "Manter NCLC 7+ com prática semanal", "Maintain NCLC 7+ with weekly practice"),
          M("career", "BUILD", "Networking: 5 eventos locais de cyber", "Networking: 5 local cyber events"),
          M("career", "REVIEW", "Revisar progresso profissional e ajustar plano", "Review professional progress and adjust plan"),
          M("immigration", "RESEARCH", "Preparar documentação para cidadania (2036)", "Prepare documentation for citizenship (2036)"),
          M("immigration", "REVIEW", "Revisar requisitos de cidadania e cronograma", "Review citizenship requirements and timeline"),
        ],
      },
    ],
  },
];

// ============================================================
// GERAÇÃO DE MESES A PARTIR DE CADA NÍVEL DE DETALHE
// ============================================================

function pad2(n) {
  return String(n).padStart(2, "0");
}

function buildMissionId(phase, year, monthIndex, idx) {
  return `phase-${phase.id}-${year}-${pad2(monthIndex + 1)}-${idx}`;
}

function createMonthsFromMonthly(phase) {
  return phase.months.map((m) => {
    const month = monthNames[m.monthIndex];
    return {
      year: m.year,
      month,
      monthIndex: m.monthIndex,
      theme: m.theme,
      milestone: m.milestone,
      missions: m.missions.map((mission, idx) => ({
        ...mission,
        id: buildMissionId(phase, m.year, m.monthIndex, idx),
        monthIndex: m.monthIndex,
        missionNumber: pad2(idx + 1),
      })),
    };
  });
}

function createMonthsFromQuarterly(phase) {
  const months = [];
  phase.quarters.forEach((quarter) => {
    quarter.missionsByMonth.forEach((monthMissions, offsetInQuarter) => {
      const monthIndex = (quarter.quarter - 1) * 3 + offsetInQuarter;
      months.push({
        year: quarter.year,
        month: monthNames[monthIndex],
        monthIndex,
        theme: quarter.theme,
        milestone: quarter.milestone,
        missions: monthMissions.map((mission, idx) => ({
          ...mission,
          id: buildMissionId(phase, quarter.year, monthIndex, idx),
          monthIndex,
          missionNumber: pad2(idx + 1),
        })),
      });
    });
  });
  return months;
}

function createMonthsFromAnnual(phase) {
  const months = [];
  phase.yearBlocks.forEach((yearData) => {
    for (let monthIndex = 0; monthIndex < 12; monthIndex += 1) {
      const isSemester1 = monthIndex < 6;
      const semester = isSemester1 ? yearData.semester1 : yearData.semester2;
      const rotating = yearData.rotatingMissions;
      const rotated = [
        rotating[monthIndex % rotating.length],
        rotating[(monthIndex + 3) % rotating.length],
        rotating[(monthIndex + 6) % rotating.length],
      ].filter((item, i, arr) => arr.indexOf(item) === i);

      months.push({
        year: yearData.year,
        month: monthNames[monthIndex],
        monthIndex,
        theme: yearData.theme,
        milestone: semester.milestone,
        missions: rotated.map((mission, idx) => ({
          ...mission,
          id: buildMissionId(phase, yearData.year, monthIndex, idx),
          monthIndex,
          missionNumber: pad2(idx + 1),
        })),
      });
    }
  });
  return months;
}

function createMonthsForPhase(phase) {
  if (phase.detailLevel === "monthly") return createMonthsFromMonthly(phase);
  if (phase.detailLevel === "quarterly") return createMonthsFromQuarterly(phase);
  if (phase.detailLevel === "annual") return createMonthsFromAnnual(phase);
  return [];
}

const campaignPhases = phaseDefinitions.map((phase) => ({
  ...phase,
  months: createMonthsForPhase(phase),
}));

// ============================================================
// DETALHES COMPLETOS DE UMA MISSÃO (para o modal)
// ============================================================

function createMissionDetails({ mission, month }) {
  const track = trackNames[mission.trackId] || trackNames.technical;
  const typeDef = typeDefinitions[mission.type] || typeDefinitions.STUDY;
  const time = mission.time || typeDef.defaultTime;

  const isLanguageMission =
    mission.trackId === "english" || mission.trackId === "french";

  const isResearchMission =
    mission.trackId === "immigration" ||
    mission.trackId === "career" ||
    mission.type === "RESEARCH";

  const cost = isResearchMission
    ? {
        pt: "Gratuito — confirmar fonte e disponibilidade",
        en: "Free — confirm source and availability",
      }
    : {
        pt: "Preferencialmente gratuito",
        en: "Preferably free",
      };

  const steps = {
    pt: [
      `Retomar o objetivo de ${month.month.pt} de ${month.year} antes de começar.`,
      "Separar a missão em partes de 25-45 minutos.",
      "Executar a parte principal, sem abrir frentes paralelas.",
      "Registrar o que foi feito e as dúvidas encontradas.",
      "Guardar a evidência em local organizado.",
      "Definir o próximo passo concreto antes de encerrar.",
    ],
    en: [
      `Review the objective for ${month.month.en} ${month.year} before starting.`,
      "Split the mission into 25-45 min chunks.",
      "Complete the main part without opening parallel tracks.",
      "Record what was done and questions found.",
      "Store evidence in an organized place.",
      "Define a concrete next step before finishing.",
    ],
  };

  return {
    id: mission.id,
    trackId: mission.trackId,
    track,
    type: mission.type,
    typeLabel: typeDef.label,
    title: mission.title,
    month: {
      pt: `${month.month.pt} de ${month.year}`,
      en: `${month.month.en} ${month.year}`,
    },
    objective: typeDef.objective(mission),
    relevance: typeDef.relevance(mission, track),
    prerequisites: {
      pt: [
        "Verificar o tempo disponível na semana.",
        "Escolher uma fonte confiável ou ambiente seguro.",
        "Definir a menor entrega possível.",
        "Evitar transformar a missão em algo maior que o planejado.",
      ],
      en: [
        "Check available time during the week.",
        "Choose a reliable source or safe environment.",
        "Define the smallest possible deliverable.",
        "Avoid turning the mission into something larger than planned.",
      ],
    },
    steps,
    time,
    cost,
    evidence: typeDef.evidence,
    success: {
      pt: "Conseguir explicar o que foi feito, qual competência foi praticada e qual evidência demonstra o trabalho.",
      en: "Explain what was done, which competency was practiced and what evidence demonstrates the work.",
    },
    nextStep: {
      pt: "Revisar a evidência em outro momento e escolher uma evolução pequena ou correção necessária.",
      en: "Review the evidence later and choose a small improvement or necessary correction.",
    },
    difficultAlternative: {
      pt: "Dedicar 10–15 minutos ao tema, registrar uma descoberta e definir o menor próximo passo possível.",
      en: "Spend 10–15 minutes on the topic, record one discovery and define the smallest possible next step.",
    },
    linkedLibraryId: mission.linkedLibraryId || null,
    isLanguageMission,
  };
}

// ============================================================
// COMPONENTE CAMPAIGN
// ============================================================

function Campaign({ data, t, onOpenMission }) {
  const [selectedPhaseId, setSelectedPhaseId] = useState(1);
  const [selectedMonthIndex, setSelectedMonthIndex] = useState(0);

  const selectedPhase = campaignPhases.find(
    (phase) => phase.id === selectedPhaseId
  );

  const selectedMonth = selectedPhase?.months?.[selectedMonthIndex];

  function handlePhaseChange(phaseId) {
    setSelectedPhaseId(phaseId);
    setSelectedMonthIndex(0);
  }

  function handleMonthChange(monthIndex) {
    setSelectedMonthIndex(monthIndex);
  }

  function handleMissionClick(mission, month) {
    const completeMission = createMissionDetails({ mission, month });
    onOpenMission(completeMission);
  }

  return (
    <section className="campaign-page">
      <div className="campaign-header">
        <span className="eyebrow">{t.campaignMap}</span>
        <h2>
          {data.language === "pt"
            ? "Uma rota até 2033"
            : "A route to 2033"}
        </h2>
        <p>
          {data.language === "pt"
            ? "Transforme objetivos grandes em missões nomeadas, com recursos vinculados e evidências concretas."
            : "Turn large goals into named missions, with linked resources and concrete evidence."}
        </p>
      </div>

      <div className="campaign-notice">
        <strong>{t.aspiration}</strong>
        <span>
          {data.language === "pt"
            ? "Estar no Canadá em 2033, empregada em cybersecurity, via Express Entry (categoria francófona) e/ou PNP Tech."
            : "Be in Canada in 2033, employed in cybersecurity, through Express Entry (French category) and/or PNP Tech."}
        </span>
      </div>

      <div className="phase-list">
        {campaignPhases.map((phase) => {
          const isSelected = selectedPhaseId === phase.id;
          const completedInPhase =
            phase.months
              ?.flatMap((month) => month.missions)
              .filter((mission) =>
                data.completedMissions?.includes(mission.id)
              ).length || 0;
          const totalInPhase =
            phase.months?.flatMap((month) => month.missions).length || 0;

          return (
            <button
              key={phase.id}
              className={`phase-card ${isSelected ? "selected" : ""}`}
              onClick={() => handlePhaseChange(phase.id)}
              type="button"
            >
              <span className="phase-number">
                {String(phase.id).padStart(2, "0")}
              </span>
              <div>
                <span className="phase-years">{phase.years}</span>
                <h2>{phase.title[data.language]}</h2>
                <p>{phase.description[data.language]}</p>
                {phase.strategy && (
                  <small style={{ display: "block", marginTop: 6 }}>
                    <strong>
                      {data.language === "pt" ? "Estratégia: " : "Strategy: "}
                    </strong>
                    {phase.strategy[data.language]}
                  </small>
                )}
                <small>
                  {completedInPhase} / {totalInPhase}{" "}
                  {data.language === "pt"
                    ? "missões concluídas"
                    : "missions completed"}
                </small>
              </div>
              <span className="phase-status">
                {phase.active ? t.inProgress : t.reviewable}
              </span>
            </button>
          );
        })}
      </div>

      {selectedPhase?.months ? (
        <div className="monthly-planner">
          <div className="month-tabs">
            {selectedPhase.months.map((month, index) => {
              const isSelected = selectedMonthIndex === index;
              const completedCount = month.missions.filter((mission) =>
                data.completedMissions?.includes(mission.id)
              ).length;

              return (
                <button
                  key={`${month.month.pt}-${month.year}`}
                  className={isSelected ? "active" : ""}
                  onClick={() => handleMonthChange(index)}
                  type="button"
                  aria-current={isSelected ? "page" : undefined}
                >
                  <span>{month.month[data.language]}</span>
                  <small>
                    {completedCount}/{month.missions.length}
                  </small>
                </button>
              );
            })}
          </div>

          {selectedMonth && (
            <article className="month-detail">
              <div className="month-heading">
                <div>
                  <span className="eyebrow">{selectedMonth.year}</span>
                  <h2>{selectedMonth.month[data.language]}</h2>
                  {selectedMonth.theme && (
                    <p style={{ marginTop: 4, opacity: 0.8 }}>
                      {selectedMonth.theme[data.language]}
                    </p>
                  )}
                </div>
                <span className="month-status">{t.reviewable}</span>
              </div>

              <div className="mission-list">
                {selectedMonth.missions.map((mission, index) => {
                  const isCompleted = data.completedMissions?.includes(mission.id);
                  const typeDef = typeDefinitions[mission.type];
                  return (
                    <button
                      key={mission.id}
                      className={`campaign-mission ${isCompleted ? "completed" : ""}`}
                      onClick={() => handleMissionClick(mission, selectedMonth)}
                      type="button"
                    >
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      <div style={{ flex: 1, textAlign: "left" }}>
                        <strong>
                          {isCompleted && "✓ "}
                          {mission.title[data.language]}
                        </strong>
                        <small style={{ display: "block", opacity: 0.75, marginTop: 2 }}>
                          {typeDef?.label?.[data.language]} ·{" "}
                          {trackNames[mission.trackId]?.[data.language]}
                        </small>
                      </div>
                      <b aria-hidden="true">→</b>
                    </button>
                  );
                })}
              </div>

              <div className="month-milestone">
                <span className="eyebrow">
                  {data.language === "pt" ? "MARCO DO MÊS" : "MONTHLY MILESTONE"}
                </span>
                <p>{selectedMonth.milestone[data.language]}</p>
              </div>
            </article>
          )}
        </div>
      ) : (
        <div className="future-phase">
          <span className="eyebrow">{t.futurePhase}</span>
          <h2>
            {data.language === "pt"
              ? "Esta fase será revisada conforme novas informações."
              : "This phase will be reviewed as new information becomes available."}
          </h2>
          <p>
            {data.language === "pt"
              ? "As missões são orientadoras. Elas podem ser adaptadas conforme formação, experiência, finanças, idioma, oportunidades e regras vigentes."
              : "The missions are guidance. They can be adapted according to education, experience, finances, language, opportunities and current rules."}
          </p>
        </div>
      )}
    </section>
  );
}

export { campaignPhases };
export default Campaign;