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
      role: "Backend & product engineering",
      stack: ["Java 17", "Spring Boot 3", "PostgreSQL", "Thymeleaf / Vite"],
      challenge: "Move beyond a CRUD surface when authentication, data ownership, reporting and operational context must work as one system.",
      keyDecision: "Keep authorization and ownership checks in explicit backend layers, with scoped persistence instead of trusting the interface.",
      evidence: "Architecture, data-isolation, negative-test and CI plans define the proof path; execution artifacts for stronger security claims remain pending.",
      result: "A SaaS architecture story that connects task operations, controlled sessions, scoped data and modular reporting.",
      status: "Designed · evidence in progress",
      statusTone: "designed",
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
      evidence: "Production builds, Vitest, Playwright, Lighthouse reports and the evidence register provide reproducible records inside this repository.",
      result: "A multilingual static case-study system with clearer hiring paths, modular project loading and evidence-aware storytelling.",
      status: "Verified · actively evolving",
      statusTone: "verified",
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
      role: "Engenharia de backend e produto",
      stack: ["Java 17", "Spring Boot 3", "PostgreSQL", "Thymeleaf / Vite"],
      challenge: "Ir além da superfície CRUD quando autenticação, propriedade dos dados, relatórios e contexto operacional precisam funcionar como um único sistema.",
      keyDecision: "Manter autorização e checagens de propriedade em camadas explícitas do backend, com persistência por escopo em vez de confiar na interface.",
      evidence: "Arquitetura, isolamento de dados e planos de testes negativos e CI definem o caminho de prova; artefatos para claims fortes de segurança seguem pendentes.",
      result: "Uma narrativa de arquitetura SaaS que conecta operação de tarefas, sessões controladas, dados com escopo e relatórios modulares.",
      status: "Designed · evidências em andamento",
      statusTone: "designed",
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
      evidence: "Builds de produção, Vitest, Playwright, relatórios Lighthouse e o registro de evidências formam provas reproduzíveis dentro deste repositório.",
      result: "Um sistema estático e multilíngue de cases, com caminhos de contratação claros, carregamento modular e narrativa orientada por evidências.",
      status: "Verified · evolução ativa",
      statusTone: "verified",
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
      role: "Ingeniería de backend y producto",
      stack: ["Java 17", "Spring Boot 3", "PostgreSQL", "Thymeleaf / Vite"],
      challenge: "Ir más allá de una superficie CRUD cuando autenticación, propiedad de datos, reportes y contexto operacional deben funcionar como un solo sistema.",
      keyDecision: "Mantener autorización y controles de propiedad en capas explícitas del backend, con persistencia por alcance en vez de confiar en la interfaz.",
      evidence: "Arquitectura, aislamiento de datos y planes de pruebas negativas y CI definen el camino de prueba; los artefactos para claims fuertes de seguridad siguen pendientes.",
      result: "Una narrativa de arquitectura SaaS que conecta operación de tareas, sesiones controladas, datos con alcance y reportes modulares.",
      status: "Designed · evidencias en curso",
      statusTone: "designed",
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
      evidence: "Builds de producción, Vitest, Playwright, reportes Lighthouse y el registro de evidencias forman pruebas reproducibles dentro de este repositorio.",
      result: "Un sistema estático y multilingüe de casos, con rutas de contratación claras, carga modular y narrativa orientada por evidencias.",
      status: "Verified · evolución activa",
      statusTone: "verified",
    },
  },
} as const satisfies Record<Locale, Record<ProjectSlug, CaseStudySummaryContent>>;
