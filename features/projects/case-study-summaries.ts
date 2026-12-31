import type { Locale } from "@/shared/i18n/LanguageContext";
import type { ProjectSlug } from "./registry";

export interface CaseStudyMaturity {
  implementation: string;
  testing: string;
  publicEvidence: string;
}

export interface CaseStudySummaryContent {
  role: string;
  stack: readonly string[];
  challenge: string;
  keyDecision: string;
  evidence: string;
  result: string;
  status: string;
  statusTone: "verified" | "partial" | "designed";
  maturity?: CaseStudyMaturity;
}

export const caseStudySummaries = {
  en: {
    "music-player": {
      role: "Product engineering · Flutter (OHÙN)",
      stack: ["Flutter", "Dart", "just_audio / audio_service", "SQLite v32", "Provider", "home_widget"],
      challenge: "Keep personal libraries, queue recovery, listening history, offline lyrics and enriched metadata reliable across mobile and desktop while staying honest about DSP and platform limits.",
      keyDecision: "Route production playback and certified session tracking once through the authoritative AppAudioHandler boundary, backed by versioned SQLite migrations (v30–v32) and isolated local features.",
      evidence: "Owner-reported README checkpoint: 1,590 Flutter tests passing, clean flutter analyze, Android/Web/Windows release builds, 1,000-track scale gate and Samsung/ASUS physical A–G matrices (external artifacts pending link attachment).",
      result: "2.5.0 Audiophile UX is release-candidate eligible under the OHÙN identity. Phases 3A/3B/3C.5 and 3.1–3.4 closed; Phase 3.5A–C packaged 140 OPRA AutoEQ profiles ahead of 3.5D runtime integration.",
      status: "Implemented · Phases 3.1–3.4 closed (README-reported)",
      statusTone: "partial",
      maturity: {
        implementation: "2.5.0 RC + Phases 3.1–3.4 closed · 3.5D next · remote lyrics disabled",
        testing: "1,590 Flutter tests · clean analyze · Samsung/ASUS A–G physical matrices",
        publicEvidence: "Reported via OHÙN README · iOS/macOS/Linux native builds host-gated",
      },
    },
    "saas-data-control": {
      role: "Backend & full-stack engineering (Task Manager Pro)",
      stack: ["Java 17", "Spring Boot 3.4", "PostgreSQL 15", "Spring Security / JWT", "Testcontainers", "Vite / SASS"],
      challenge: "Evolve a task CRUD into a multi-user system where authentication, refresh-token rotation, data isolation and modular exports are enforced by the backend.",
      keyDecision: "Scope every query to the authenticated user (findByIdAndUsuarioId), rotate short-lived JWT refresh tokens with scheduled cleanup and decouple PDF/XLSX exports via ReportExporter.",
      evidence: "Public repository (github.com/vanderlei-vidor/task-manager-pro) and README report 4 test suites (19 + 37 + 32 + 16 = 104 tests) with Testcontainers PostgreSQL 15 and JaCoCo; CI run links remain pending attachment here.",
      result: "v1.0.0 architecture covering Kanban, Calendar, Dashboard/Heatmap, scoped repositories, 7-1 SASS (25 files), 11 ES6 modules and Docker setup; v1.1 (WebSocket, comments, attachments) is next.",
      status: "Implemented · v1.0.0 (README-reported · repo public)",
      statusTone: "partial",
      maturity: {
        implementation: "v1.0.0 complete (JWT rotation, scoped queries, PDF/XLSX, Docker) · v1.1 planned",
        testing: "JUnit 5 + Mockito + Testcontainers (104 tests reported across 4 suites)",
        publicEvidence: "Public GitHub repo linked · CI/JaCoCo artifact links pending attachment",
      },
    },
    "english-tutor": {
      role: "Full-stack & backend architecture (AI Polyglot Tutor)",
      stack: ["Flutter", "FastAPI", "PostgreSQL", "SQLAlchemy", "LM Studio", "SpeechEngine"],
      challenge: "A fluent chatbot can ignore learner level, recurring mistakes and lesson continuity while making unverified claims about accuracy or privacy.",
      keyDecision: "Route POST /chat through GrammarEngine, PedagogicalAnalysis and TeacherBrain before a configurable LM Studio endpoint, then apply JSON validation, TeacherOutputPolicy and Sanitizer.",
      evidence: "Architecture aligned to backend observed on 2026-11-15 (routes/chat.py, chat_schemas.py); pytest/CI reports and external repository links are pending attachment.",
      result: "A working multi-language tutor architecture (EN, ES, FR, DE, IT configured) with explicit limits on grammar coverage, acoustic speech diagnosis, LLM accuracy and local-privacy configuration.",
      status: "Implemented · backend architecture observed (2026-11-15)",
      statusTone: "partial",
      maturity: {
        implementation: "POST /chat pipeline + 5 configured language providers · acoustic diagnosis pending",
        testing: "pytest & compileall defined · CI / test-run artifacts pending attachment",
        publicEvidence: "Aligned to observed backend README · privacy depends on runtime config",
      },
    },
    "portfolio-nexus": {
      role: "Product design · Frontend engineering",
      stack: ["Next.js 16", "React 19", "TypeScript", "Playwright"],
      challenge: "Turn four visually distinct projects into one portfolio that explains decisions, evidence and limits with a coherent reading path.",
      keyDecision: "Resolve every case through a typed registry, generate canonical static routes and separate raw evidence from approved public claims.",
      evidence: "Dual-deploy builds (Vercel + GitHub Pages subpath), 12 Vitest tests, 22 Playwright E2E checks (incl. Axe WCAG 2.2 AA), bundle budget, motion profile and Lighthouse reports live in this repository.",
      result: "A multilingual static case-study system with clear hiring paths, mobile Lighthouse 100/100/100/100 (DevTools, LCP 1.1 s) and evidence-aware storytelling.",
      status: "Verified · Sprint 7 closing",
      statusTone: "verified",
      maturity: {
        implementation: "Live dual-deploy (Vercel canonical + GitHub Pages /portfolio-aaa)",
        testing: "GitHub Actions CI · 12 Vitest · 22 Playwright E2E · bundle budget · motion profile",
        publicEvidence: "Public repo + ADRs + CLAIMS_REGISTER + evidence/ (3× CLI mobile JSON pending)",
      },
    },
  },
  pt: {
    "music-player": {
      role: "Engenharia de produto · Flutter (OHÙN)",
      stack: ["Flutter", "Dart", "just_audio / audio_service", "SQLite v32", "Provider", "home_widget"],
      challenge: "Manter bibliotecas pessoais, recuperação de fila, histórico certificado, letras offline e metadados enriquecidos confiáveis entre mobile e desktop sem esconder limites de DSP e plataforma.",
      keyDecision: "Integrar playback de produção e rastreamento certificado de sessão uma única vez na fronteira autoritativa AppAudioHandler, com migrações SQLite versionadas (v30–v32) e módulos locais isolados.",
      evidence: "Checkpoint reportado no README do OHÙN: 1.590 testes Flutter passando, flutter analyze limpo, builds release Android/Web/Windows, gate de 1.000 faixas e matrizes físicas Samsung/ASUS A–G (artefatos externos pendentes de link).",
      result: "Escopo 2.5.0 Audiophile UX elegível a release candidate sob a identidade OHÙN. Fases 3A/3B/3C.5 e 3.1–3.4 fechadas; 3.5A–C empacotaram 140 perfis AutoEQ OPRA antes da integração 3.5D.",
      status: "Implementado · Fases 3.1–3.4 fechadas (reportado via README)",
      statusTone: "partial",
      maturity: {
        implementation: "2.5.0 RC + Fases 3.1–3.4 fechadas · 3.5D na fila · letras remotas desabilitadas",
        testing: "1.590 testes Flutter · analyze limpo · matrizes físicas Samsung/ASUS A–G",
        publicEvidence: "Documentado via README do OHÙN · builds iOS/macOS/Linux host-gated",
      },
    },
    "saas-data-control": {
      role: "Engenharia backend & full-stack (Task Manager Pro)",
      stack: ["Java 17", "Spring Boot 3.4", "PostgreSQL 15", "Spring Security / JWT", "Testcontainers", "Vite / SASS"],
      challenge: "Evoluir um CRUD de tarefas para um sistema multiusuário em que autenticação, rotação de refresh tokens, isolamento de dados e exportação modular sejam impostos pelo backend.",
      keyDecision: "Aplicar escopo do usuário autenticado em todas as consultas (findByIdAndUsuarioId), rotacionar refresh tokens JWT com limpeza agendada e desacoplar PDF/XLSX via ReportExporter.",
      evidence: "Repositório público (github.com/vanderlei-vidor/task-manager-pro) e README reportam 4 suítes (19 + 37 + 32 + 16 = 104 testes) com Testcontainers PostgreSQL 15 e JaCoCo; links de CI seguem pendentes aqui.",
      result: "Arquitetura v1.0.0 cobrindo Kanban, Calendário, Dashboard/Heatmap, repositories com escopo, SASS 7-1 (25 arquivos), 11 módulos ES6 e Docker; v1.1 (WebSocket, comentários, anexos) na sequência.",
      status: "Implementado · v1.0.0 (reportado via README · repo público)",
      statusTone: "partial",
      maturity: {
        implementation: "v1.0.0 completa (rotação JWT, queries com escopo, PDF/XLSX, Docker) · v1.1 planejada",
        testing: "JUnit 5 + Mockito + Testcontainers (104 testes reportados em 4 suítes)",
        publicEvidence: "Repositório GitHub público linkado · links de CI/JaCoCo pendentes",
      },
    },
    "english-tutor": {
      role: "Arquitetura full-stack & backend (AI Polyglot Tutor)",
      stack: ["Flutter", "FastAPI", "PostgreSQL", "SQLAlchemy", "LM Studio", "SpeechEngine"],
      challenge: "Um chat fluente pode ignorar nível do aluno, erros recorrentes e continuidade da lesson — e ainda induzir promessas sem base sobre precisão ou privacidade.",
      keyDecision: "Orquestrar POST /chat via GrammarEngine, PedagogicalAnalysis e TeacherBrain antes do endpoint configurável LM Studio, aplicando validação JSON, TeacherOutputPolicy e Sanitizer.",
      evidence: "Arquitetura alinhada ao backend observado em 2026-11-15 (routes/chat.py, chat_schemas.py); relatórios de pytest/CI e links externos ainda pendentes de anexo.",
      result: "Arquitetura de tutor multilíngue (EN, ES, FR, DE e IT configurados) com limites explícitos de cobertura gramatical, diagnóstico acústico, acurácia do LLM e privacidade por configuração.",
      status: "Implementado · arquitetura observada (2026-11-15)",
      statusTone: "partial",
      maturity: {
        implementation: "Pipeline POST /chat + 5 providers configurados · diagnóstico acústico pendente",
        testing: "pytest e compileall definidos · artefatos de CI/execução pendentes",
        publicEvidence: "Alinhado ao README do backend · privacidade depende da configuração",
      },
    },
    "portfolio-nexus": {
      role: "Product design · Engenharia frontend",
      stack: ["Next.js 16", "React 19", "TypeScript", "Playwright"],
      challenge: "Transformar quatro projetos visualmente distintos em um portfólio que explique decisões, evidências e limites por um caminho de leitura coerente.",
      keyDecision: "Resolver cada case por um registry tipado, gerar rotas estáticas canônicas e separar evidência bruta de claims públicos aprovados.",
      evidence: "Builds dual-deploy (Vercel + GitHub Pages subpath), 12 Vitest, 22 Playwright E2E (incl. Axe WCAG 2.2 AA), bundle budget, motion profile e relatórios Lighthouse vivem neste repositório.",
      result: "Sistema estático multilíngue com caminhos claros de contratação, Lighthouse mobile 100/100/100/100 (DevTools, LCP 1.1 s) e narrativa orientada por evidências.",
      status: "Verified · Sprint 7 em fechamento",
      statusTone: "verified",
      maturity: {
        implementation: "Dual-deploy no ar (Vercel canônico + GitHub Pages /portfolio-aaa)",
        testing: "GitHub Actions CI · 12 Vitest · 22 Playwright E2E · bundle budget · motion profile",
        publicEvidence: "Repo público + ADRs + CLAIMS_REGISTER + evidence/ (3× JSON CLI mobile pendentes)",
      },
    },
  },
  es: {
    "music-player": {
      role: "Ingeniería de producto · Flutter (OHÙN)",
      stack: ["Flutter", "Dart", "just_audio / audio_service", "SQLite v32", "Provider", "home_widget"],
      challenge: "Mantener bibliotecas personales, recuperación de cola, historial certificado, letras offline y metadatos enriquecidos confiables entre móvil y escritorio sin ocultar límites de DSP ni plataforma.",
      keyDecision: "Integrar reproducción en producción y registro certificado de sesión una sola vez en la frontera autoritativa AppAudioHandler, con migraciones SQLite versionadas (v30–v32) y módulos locales aislados.",
      evidence: "Checkpoint reportado en el README de OHÙN: 1.590 tests Flutter aprobados, flutter analyze limpio, builds release Android/Web/Windows, gate de 1.000 pistas y matrices físicas Samsung/ASUS A–G (artefactos externos pendientes de enlace).",
      result: "Alcance 2.5.0 Audiophile UX elegible a release candidate bajo la identidad OHÙN. Fases 3A/3B/3C.5 y 3.1–3.4 cerradas; 3.5A–C empaquetaron 140 perfiles AutoEQ OPRA antes de la integración 3.5D.",
      status: "Implementado · Fases 3.1–3.4 cerradas (reportado vía README)",
      statusTone: "partial",
      maturity: {
        implementation: "2.5.0 RC + Fases 3.1–3.4 cerradas · 3.5D siguiente · letras remotas deshabilitadas",
        testing: "1.590 tests Flutter · analyze limpio · matrices físicas Samsung/ASUS A–G",
        publicEvidence: "Documentado vía README de OHÙN · builds iOS/macOS/Linux host-gated",
      },
    },
    "saas-data-control": {
      role: "Ingeniería backend y full-stack (Task Manager Pro)",
      stack: ["Java 17", "Spring Boot 3.4", "PostgreSQL 15", "Spring Security / JWT", "Testcontainers", "Vite / SASS"],
      challenge: "Evolucionar un CRUD de tareas hacia un sistema multiusuario donde autenticación, rotación de refresh tokens, aislamiento de datos y exportación modular son impuestos por el backend.",
      keyDecision: "Aplicar alcance del usuario autenticado en todas las consultas (findByIdAndUsuarioId), rotar refresh tokens JWT con limpieza programada y desacoplar PDF/XLSX vía ReportExporter.",
      evidence: "Repositorio público (github.com/vanderlei-vidor/task-manager-pro) y README reportan 4 suites (19 + 37 + 32 + 16 = 104 tests) con Testcontainers PostgreSQL 15 y JaCoCo; enlaces de CI pendientes aquí.",
      result: "Arquitectura v1.0.0 cubriendo Kanban, Calendario, Dashboard/Heatmap, repositories con alcance, SASS 7-1 (25 archivos), 11 módulos ES6 y Docker; v1.1 (WebSocket, comentarios, adjuntos) a continuación.",
      status: "Implementado · v1.0.0 (reportado vía README · repo público)",
      statusTone: "partial",
      maturity: {
        implementation: "v1.0.0 completa (rotación JWT, queries con alcance, PDF/XLSX, Docker) · v1.1 planeada",
        testing: "JUnit 5 + Mockito + Testcontainers (104 tests reportados en 4 suites)",
        publicEvidence: "Repositorio GitHub público enlazado · artefactos CI/JaCoCo pendientes",
      },
    },
    "english-tutor": {
      role: "Arquitectura full-stack y backend (AI Polyglot Tutor)",
      stack: ["Flutter", "FastAPI", "PostgreSQL", "SQLAlchemy", "LM Studio", "SpeechEngine"],
      challenge: "Un chat fluido puede ignorar nivel, errores recurrentes y continuidad de la clase, e inducir promesas sin evidencia sobre precisión o privacidad.",
      keyDecision: "Orquestar POST /chat mediante GrammarEngine, PedagogicalAnalysis y TeacherBrain antes del endpoint configurable LM Studio, aplicando validación JSON, TeacherOutputPolicy y Sanitizer.",
      evidence: "Arquitectura alineada al backend observado el 2026-11-15 (routes/chat.py, chat_schemas.py); reportes pytest/CI y enlaces externos pendientes de adjuntar.",
      result: "Arquitectura de tutor multilingüe (EN, ES, FR, DE e IT configurados) con límites explícitos en cobertura gramatical, diagnóstico acústico, precisión del LLM y privacidad por configuración.",
      status: "Implementado · arquitectura observada (2026-11-15)",
      statusTone: "partial",
      maturity: {
        implementation: "Pipeline POST /chat + 5 providers configurados · diagnóstico acústico pendiente",
        testing: "pytest y compileall definidos · artefactos CI/ejecución pendientes",
        publicEvidence: "Alineado al README del backend · privacidad depende de la configuración",
      },
    },
    "portfolio-nexus": {
      role: "Product design · Ingeniería frontend",
      stack: ["Next.js 16", "React 19", "TypeScript", "Playwright"],
      challenge: "Transformar cuatro proyectos visualmente distintos en un portfolio que explique decisiones, evidencias y límites mediante un recorrido de lectura coherente.",
      keyDecision: "Resolver cada caso con un registry tipado, generar rutas estáticas canónicas y separar evidencia bruta de claims públicos aprobados.",
      evidence: "Builds dual-deploy (Vercel + GitHub Pages subpath), 12 Vitest, 22 Playwright E2E (incl. Axe WCAG 2.2 AA), bundle budget, motion profile y reportes Lighthouse viven en este repositorio.",
      result: "Sistema estático y multilingüe con rutas claras de contratación, Lighthouse móvil 100/100/100/100 (DevTools, LCP 1.1 s) y narrativa orientada por evidencias.",
      status: "Verified · Sprint 7 en cierre",
      statusTone: "verified",
      maturity: {
        implementation: "Dual-deploy activo (Vercel canónico + GitHub Pages /portfolio-aaa)",
        testing: "GitHub Actions CI · 12 Vitest · 22 Playwright E2E · bundle budget · motion profile",
        publicEvidence: "Repo público + ADRs + CLAIMS_REGISTER + evidence/ (3× JSON CLI móvil pendientes)",
      },
    },
  },
} as const satisfies Record<Locale, Record<ProjectSlug, CaseStudySummaryContent>>;
