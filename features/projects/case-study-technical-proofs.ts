import type { Locale } from "@/shared/i18n/LanguageContext";
import type { ProjectSlug } from "./registry";

interface ArchitectureStage {
  title: string;
  description: string;
}

interface TradeOff {
  decision: string;
  benefit: string;
  cost: string;
}

interface NextStep {
  title: string;
  description: string;
}

export interface CaseStudyTechnicalProofContent {
  eyebrow: string;
  title: string;
  intro: string;
  architectureLabel: string;
  architectureDescription: string;
  tradeOffsLabel: string;
  decisionLabel: string;
  benefitLabel: string;
  costLabel: string;
  nextStepsLabel: string;
  nextStepsDescription: string;
  stages: readonly ArchitectureStage[];
  tradeOffs: readonly TradeOff[];
  nextSteps: readonly NextStep[];
}

export const caseStudyTechnicalProofs = {
  en: {
    "music-player": {
      eyebrow: "Technical proof",
      title: "Authoritative playback boundary, explicit platform limits.",
      intro: "OHÙN routes playback and session tracking through one boundary while documenting DSP limitations, disabled remote lyrics licensing and host-gated builds.",
      architectureLabel: "Architecture flow",
      architectureDescription: "Playback commands and listening events pass through isolated local-first layers before reaching native media APIs.",
      tradeOffsLabel: "Trade-offs",
      decisionLabel: "Decision",
      benefitLabel: "Benefit",
      costLabel: "Cost",
      nextStepsLabel: "Next release steps",
      nextStepsDescription: "These slices remain before the Phase 4 commercial Android launch.",
      stages: [
        { title: "Flutter UI & Widgets", description: "Library, player, synchronized local lyrics (.lrc/.txt) and Android home-screen widgets." },
        { title: "AppAudioHandler", description: "Single authoritative boundary for playback commands, queue restore and certified session facts." },
        { title: "SQLite v32 Layer", description: "Versioned migrations separating legacy history (v30), lyrics cache (v31) and metadata sidecars (v32)." },
        { title: "Native & Local I/O", description: "just_audio / audio_session, PIN-protected Wi-Fi import (shelf/mime) and OS media controls." },
      ],
      tradeOffs: [
        { decision: "Wire session tracking once at AppAudioHandler.", benefit: "Prevents duplicate or phantom listening history across UI and widget entry points.", cost: "Every playback surface must respect a stricter handler contract." },
        { decision: "Keep remote lyrics providers disabled until licensed.", benefit: "Avoids unauthorized scraping, unverified tracking and unstable runtime dependencies.", cost: "Users rely on explicit local .lrc/.txt import for now." },
        { decision: "Keep DSP boundaries as PASS_WITH_LIMITATION.", benefit: "Public claims stay defensible around the True-Peak Limiter and Analyzer.", cost: "iOS/macOS/Linux native builds still wait on host environments." },
      ],
      nextSteps: [
        { title: "Integrate OPRA AutoEQ (3.5D)", description: "Wire selection, persistence and certified runtime application of the packaged 140-profile subset." },
        { title: "Deliver Smart DJ & Analytics (3.6–3.7)", description: "Build deterministic queuing and local personal insights ahead of Phase 4 commercial launch." },
        { title: "Close licensing & host-gated builds", description: "Resolve written terms for remote lyrics (3.3D1) and validate iOS/macOS/Linux native builds." },
      ],
    },
    "saas-data-control": {
      eyebrow: "Technical proof",
      title: "Authorization belongs to the backend boundary.",
      intro: "The design keeps identity, ownership and tenant scope explicit from the request filter to persistence.",
      architectureLabel: "Architecture flow",
      architectureDescription: "Every data request carries authenticated context through service and repository boundaries.",
      tradeOffsLabel: "Trade-offs",
      decisionLabel: "Decision",
      benefitLabel: "Benefit",
      costLabel: "Cost",
      nextStepsLabel: "Next validation steps",
      nextStepsDescription: "Security and performance statements remain targets until the planned integration evidence is executed.",
      stages: [
        { title: "Client request", description: "The interface sends intent and an authenticated session." },
        { title: "Security filter", description: "Token validation builds trusted user and tenant context." },
        { title: "Service boundary", description: "Business rules and ownership checks authorize the operation." },
        { title: "Scoped persistence", description: "Repository queries constrain access before PostgreSQL." },
      ],
      tradeOffs: [
        { decision: "Use tenant-scoped repository queries.", benefit: "Ownership is enforced close to data access.", cost: "Every query path needs explicit scope coverage." },
        { decision: "Return 404 for out-of-scope resources.", benefit: "Resource enumeration reveals less information.", cost: "Diagnostics require stronger internal observability." },
        { decision: "Start with shared-schema multi-tenancy.", benefit: "Operations and reporting stay simpler initially.", cost: "Isolation depends on disciplined application controls." },
      ],
      nextSteps: [
        { title: "Execute negative tenant tests", description: "Use Testcontainers to prove cross-tenant reads and writes are denied." },
        { title: "Benchmark report queries", description: "Measure indexes, pagination and export behavior with representative data." },
        { title: "Attach CI artifacts", description: "Publish test reports and security evidence from repeatable pipeline runs." },
      ],
    },
    "english-tutor": {
      eyebrow: "Technical proof",
      title: "Backend-owned pedagogy across the POST /chat pipeline.",
      intro: "Aligned to the observed backend (2026-11-15): rules and memory frame the prompt, a configurable LLM writes the reply, and output policies validate it before persistence.",
      architectureLabel: "Architecture flow",
      architectureDescription: "Every chat request follows a single FastAPI pipeline with optional audio processing.",
      tradeOffsLabel: "Trade-offs",
      decisionLabel: "Decision",
      benefitLabel: "Benefit",
      costLabel: "Cost",
      nextStepsLabel: "Next validation steps",
      nextStepsDescription: "These items remain open before claiming acoustic accuracy, formal pedagogy results or strict on-device privacy.",
      stages: [
        { title: "Flutter → FastAPI", description: "POST /chat carries text, language and optional base64 audio into routes/chat.py." },
        { title: "Grammar & Speech", description: "GrammarLanguageRouter (5 languages) + memory + optional SpeechEngine feed TeacherContext." },
        { title: "TeacherBrain", description: "Perception, reflection, planning and lesson execution produce TeacherPrompt." },
        { title: "LLM → Policy → SQL", description: "LM Studio output passes JSON validation, OutputPolicy and Sanitizer before PostgreSQL." },
      ],
      tradeOffs: [
        { decision: "Keep TeacherEngine as coordinator over TeacherBrain.", benefit: "Avoids split pedagogical authority across backend services.", cost: "Rule sets and lesson state require disciplined maintenance." },
        { decision: "Make LM Studio / STT endpoints configurable.", benefit: "Supports local execution without hardcoding one model host.", cost: "Privacy depends on actual deployment config, not architecture alone." },
        { decision: "Document SpeechEngine acoustic limits explicitly.", benefit: "Avoids claiming independent acoustic measurement prematurely.", cost: "Real acoustic diagnostics remain pending roadmap work." },
      ],
      nextSteps: [
        { title: "Attach pytest & CI artifacts", description: "Publish repeatable backend test runs and grammar coverage per language." },
        { title: "Build real acoustic diagnostics", description: "Replace evidence-based phoneme proxies with independent acoustic measurement." },
        { title: "Audit deployment privacy matrix", description: "Document exact data flows across LM_STUDIO_URL, STT and PostgreSQL." },
      ],
    },
    "portfolio-nexus": {
      eyebrow: "Technical proof",
      title: "Static delivery with evidence-aware storytelling.",
      intro: "The portfolio separates lightweight discovery, case loading and validation artifacts while keeping every public route exportable.",
      architectureLabel: "Architecture flow",
      architectureDescription: "Typed project metadata becomes static routes, then a stable client runtime adds language and motion.",
      tradeOffsLabel: "Trade-offs",
      decisionLabel: "Decision",
      benefitLabel: "Benefit",
      costLabel: "Cost",
      nextStepsLabel: "Next release steps",
      nextStepsDescription: "The production gate now focuses on browser coverage, accessibility and final claim review.",
      stages: [
        { title: "Typed registry", description: "Metadata and lazy case loaders define the public project set." },
        { title: "Static generation", description: "Next.js exports canonical pages for all known routes." },
        { title: "Stable runtime", description: "Language, motion and navigation mount without changing the root tree." },
        { title: "Evidence gate", description: "Tests and reports constrain what the interface can claim." },
      ],
      tradeOffs: [
        { decision: "Use a complete static export.", benefit: "Hosting stays portable, fast and inexpensive.", cost: "Server-only features require a separate service." },
        { decision: "Generate static localized /[lang] routes.", benefit: "Each language gets dedicated URLs, metadata and hreflang.", cost: "The static build multiplies pages across supported locales." },
        { decision: "Defer non-critical visual effects.", benefit: "The first viewport protects LCP and interaction readiness.", cost: "Late sections need careful loading and visual continuity." },
      ],
      nextSteps: [
        { title: "Close cross-browser QA", description: "Run the release journeys in Chromium, Firefox and WebKit." },
        { title: "Audit keyboard and contrast", description: "Validate focus order, landmarks, motion preferences and WCAG contrast." },
        { title: "Review every public claim", description: "Match visible metrics and status labels to reproducible evidence." },
      ],
    },
  },
  pt: {
    "music-player": {
      eyebrow: "Prova técnica",
      title: "Fronteira autoritativa de playback e limites explícitos.",
      intro: "O OHÙN centraliza reprodução e histórico certificado em uma única fronteira, documentando limites de DSP, letras remotas desabilitadas por licença e builds host-gated.",
      architectureLabel: "Fluxo de arquitetura",
      architectureDescription: "Comandos de playback e eventos de escuta passam por camadas local-first isoladas antes das APIs nativas.",
      tradeOffsLabel: "Trade-offs",
      decisionLabel: "Decisão",
      benefitLabel: "Benefício",
      costLabel: "Custo",
      nextStepsLabel: "Próximos passos de release",
      nextStepsDescription: "Estas entregas precedem o lançamento comercial Android (Fase 4).",
      stages: [
        { title: "UI Flutter & Widgets", description: "Biblioteca, player, letras locais sincronizadas (.lrc/.txt) e widgets Android." },
        { title: "AppAudioHandler", description: "Fronteira única para comandos de playback, restauração de fila e sessões certificadas." },
        { title: "Camada SQLite v32", description: "Migrações separando histórico legado (v30), cache de letras (v31) e metadados (v32)." },
        { title: "I/O Nativo & Local", description: "just_audio / audio_session, import Wi-Fi com PIN (shelf/mime) e controles do SO." },
      ],
      tradeOffs: [
        { decision: "Integrar sessões uma única vez no AppAudioHandler.", benefit: "Evita histórico duplicado ou falso entre UI e widgets.", cost: "Todas as superfícies precisam respeitar um contrato mais rígido." },
        { decision: "Manter letras remotas desabilitadas até haver licença.", benefit: "Evita scraping não autorizado e dependências de runtime instáveis.", cost: "Usuários dependem de importação local explícita (.lrc/.txt)." },
        { decision: "Registrar limites de DSP como PASS_WITH_LIMITATION.", benefit: "Claims públicos sobre True-Peak Limiter e Analyzer seguem defensáveis.", cost: "Builds nativos iOS/macOS/Linux ainda aguardam ambientes host." },
      ],
      nextSteps: [
        { title: "Integrar AutoEQ OPRA (3.5D)", description: "Conectar seleção, persistência e aplicação certificada dos 140 perfis empacotados." },
        { title: "Entregar Smart DJ e Analytics (3.6–3.7)", description: "Fila determinística e métricas pessoais locais antes da Fase 4." },
        { title: "Fechar licença e builds host-gated", description: "Resolver termos escritos para letras remotas (3.3D1) e validar iOS/macOS/Linux." },
      ],
    },
    "saas-data-control": {
      eyebrow: "Prova técnica",
      title: "A autorização pertence à fronteira do backend.",
      intro: "O desenho mantém identidade, propriedade e escopo de tenant explícitos do filtro da requisição até a persistência.",
      architectureLabel: "Fluxo de arquitetura",
      architectureDescription: "Cada acesso a dados carrega contexto autenticado pelas fronteiras de serviço e repositório.",
      tradeOffsLabel: "Trade-offs",
      decisionLabel: "Decisão",
      benefitLabel: "Benefício",
      costLabel: "Custo",
      nextStepsLabel: "Próximas validações",
      nextStepsDescription: "Afirmações de segurança e performance continuam como metas até a execução das evidências de integração.",
      stages: [
        { title: "Requisição do cliente", description: "A interface envia intenção e uma sessão autenticada." },
        { title: "Filtro de segurança", description: "A validação do token cria contexto confiável de usuário e tenant." },
        { title: "Fronteira de serviço", description: "Regras e checagens de propriedade autorizam a operação." },
        { title: "Persistência com escopo", description: "Consultas limitam o acesso antes do PostgreSQL." },
      ],
      tradeOffs: [
        { decision: "Usar consultas com escopo de tenant.", benefit: "A propriedade é aplicada próxima do acesso aos dados.", cost: "Cada caminho de consulta exige cobertura explícita." },
        { decision: "Retornar 404 para recursos fora do escopo.", benefit: "A enumeração revela menos informação.", cost: "O diagnóstico exige observabilidade interna mais forte." },
        { decision: "Começar com multi-tenancy em schema compartilhado.", benefit: "Operação e relatórios ficam mais simples no início.", cost: "O isolamento depende de controles disciplinados na aplicação." },
      ],
      nextSteps: [
        { title: "Executar testes negativos de tenant", description: "Usar Testcontainers para provar o bloqueio de leituras e escritas cruzadas." },
        { title: "Medir consultas de relatório", description: "Avaliar índices, paginação e exportação com dados representativos." },
        { title: "Anexar artefatos do CI", description: "Publicar relatórios de teste e segurança de execuções reproduzíveis." },
      ],
    },
    "english-tutor": {
      eyebrow: "Prova técnica",
      title: "Pedagogia controlada pelo backend no pipeline POST /chat.",
      intro: "Alinhado ao backend observado (2026-11-15): regras e memória montam o prompt, o LLM configurável gera o texto e políticas validam a saída antes da persistência.",
      architectureLabel: "Fluxo de arquitetura",
      architectureDescription: "Cada requisição de chat percorre um único pipeline FastAPI com análise de áudio opcional.",
      tradeOffsLabel: "Trade-offs",
      decisionLabel: "Decisão",
      benefitLabel: "Benefício",
      costLabel: "Custo",
      nextStepsLabel: "Próximas validações",
      nextStepsDescription: "Itens abertos antes de afirmar acurácia acústica, resultados pedagógicos formais ou privacidade estritamente local.",
      stages: [
        { title: "Flutter → FastAPI", description: "POST /chat envia texto, idioma e áudio base64 opcional para routes/chat.py." },
        { title: "Grammar & Speech", description: "GrammarLanguageRouter (5 idiomas) + memória + SpeechEngine opcional montam TeacherContext." },
        { title: "TeacherBrain", description: "Percepção, reflexão, planejamento e execução de lesson geram TeacherPrompt." },
        { title: "LLM → Policy → SQL", description: "Saída do LM Studio passa por validação JSON, OutputPolicy e Sanitizer antes do PostgreSQL." },
      ],
      tradeOffs: [
        { decision: "Manter TeacherEngine como coordenador do TeacherBrain.", benefit: "Evita autoridade pedagógica dividida entre serviços.", cost: "Regras e estado de lesson exigem manutenção disciplinada." },
        { decision: "Tornar endpoints de LM Studio e STT configuráveis.", benefit: "Permite execução local sem acoplar a um único host.", cost: "Privacidade depende da implantação real, não só da arquitetura." },
        { decision: "Documentar os limites acústicos do SpeechEngine.", benefit: "Evita prometer medição acústica independente antes da hora.", cost: "Diagnóstico acústico real permanece pendente no roadmap." },
      ],
      nextSteps: [
        { title: "Anexar evidências de pytest e CI", description: "Publicar execuções reproduzíveis e cobertura gramatical por idioma." },
        { title: "Implementar diagnóstico acústico real", description: "Evoluir a análise baseada em evidências para medição acústica independente." },
        { title: "Auditar matriz de privacidade", description: "Documentar fluxos reais entre LM_STUDIO_URL, STT e PostgreSQL." },
      ],
    },
    "portfolio-nexus": {
      eyebrow: "Prova técnica",
      title: "Entrega estática com narrativa orientada por evidências.",
      intro: "O portfólio separa descoberta leve, carregamento dos cases e artefatos de validação sem perder a exportação estática.",
      architectureLabel: "Fluxo de arquitetura",
      architectureDescription: "Metadados tipados viram rotas estáticas; depois, um runtime estável adiciona idioma e motion.",
      tradeOffsLabel: "Trade-offs",
      decisionLabel: "Decisão",
      benefitLabel: "Benefício",
      costLabel: "Custo",
      nextStepsLabel: "Próximos passos de release",
      nextStepsDescription: "O gate de produção agora se concentra em browsers, acessibilidade e revisão final de claims.",
      stages: [
        { title: "Registry tipado", description: "Metadados e loaders lazy definem o conjunto público de projetos." },
        { title: "Geração estática", description: "Next.js exporta páginas canônicas para todas as rotas conhecidas." },
        { title: "Runtime estável", description: "Idioma, motion e navegação montam sem trocar a árvore raiz." },
        { title: "Gate de evidência", description: "Testes e relatórios limitam o que a interface pode afirmar." },
      ],
      tradeOffs: [
        { decision: "Usar exportação totalmente estática.", benefit: "A hospedagem permanece portátil, rápida e econômica.", cost: "Recursos exclusivos de servidor exigem outro serviço." },
        { decision: "Gerar rotas estáticas localizadas /[lang].", benefit: "Cada idioma ganha URL, metadata e hreflang próprios.", cost: "O build estático multiplica páginas entre os idiomas suportados." },
        { decision: "Adiar efeitos visuais não críticos.", benefit: "A primeira viewport protege LCP e interação.", cost: "Seções tardias exigem cuidado com loading e continuidade visual." },
      ],
      nextSteps: [
        { title: "Fechar QA cross-browser", description: "Executar as jornadas de release em Chromium, Firefox e WebKit." },
        { title: "Auditar teclado e contraste", description: "Validar foco, landmarks, preferência de movimento e contraste WCAG." },
        { title: "Revisar cada claim público", description: "Vincular métricas e status visíveis a evidências reproduzíveis." },
      ],
    },
  },
  es: {
    "music-player": {
      eyebrow: "Prueba técnica",
      title: "Frontera autoritativa de playback y límites explícitos.",
      intro: "OHÙN centraliza reproducción e historial certificado en una sola frontera, documentando límites DSP, letras remotas deshabilitadas por licencia y builds host-gated.",
      architectureLabel: "Flujo de arquitectura",
      architectureDescription: "Los comandos de reproducción y eventos de escucha atraviesan capas local-first aisladas antes de las APIs nativas.",
      tradeOffsLabel: "Trade-offs",
      decisionLabel: "Decisión",
      benefitLabel: "Beneficio",
      costLabel: "Costo",
      nextStepsLabel: "Próximos pasos de release",
      nextStepsDescription: "Estas entregas preceden al lanzamiento comercial en Android (Fase 4).",
      stages: [
        { title: "UI Flutter y Widgets", description: "Biblioteca, player, letras locales sincronizadas (.lrc/.txt) y widgets Android." },
        { title: "AppAudioHandler", description: "Frontera única para comandos de playback, restauración de cola y sesiones certificadas." },
        { title: "Capa SQLite v32", description: "Migraciones separando historial legado (v30), caché de letras (v31) y metadatos (v32)." },
        { title: "I/O Nativo y Local", description: "just_audio / audio_session, import Wi-Fi con PIN (shelf/mime) y controles del SO." },
      ],
      tradeOffs: [
        { decision: "Integrar sesiones una sola vez en AppAudioHandler.", benefit: "Evita historial duplicado o falso entre UI y widgets.", cost: "Todas las superficies deben respetar un contrato más estricto." },
        { decision: "Mantener letras remotas deshabilitadas hasta tener licencia.", benefit: "Evita scraping no autorizado y dependencias inestables en runtime.", cost: "Los usuarios dependen de importación local explícita (.lrc/.txt)." },
        { decision: "Registrar límites DSP como PASS_WITH_LIMITATION.", benefit: "Claims sobre True-Peak Limiter y Analyzer siguen siendo defendibles.", cost: "Los builds nativos iOS/macOS/Linux aún esperan entornos host." },
      ],
      nextSteps: [
        { title: "Integrar AutoEQ OPRA (3.5D)", description: "Conectar selección, persistencia y aplicación certificada de los 140 perfiles empaquetados." },
        { title: "Entregar Smart DJ y Analytics (3.6–3.7)", description: "Cola determinista y métricas personales locales antes de la Fase 4." },
        { title: "Cerrar licencia y builds host-gated", description: "Resolver términos escritos para letras remotas (3.3D1) y validar iOS/macOS/Linux." },
      ],
    },
    "saas-data-control": {
      eyebrow: "Prueba técnica",
      title: "La autorización pertenece a la frontera del backend.",
      intro: "El diseño mantiene identidad, propiedad y alcance de tenant explícitos desde el filtro hasta la persistencia.",
      architectureLabel: "Flujo de arquitectura",
      architectureDescription: "Cada acceso a datos lleva contexto autenticado por las fronteras de servicio y repositorio.",
      tradeOffsLabel: "Trade-offs",
      decisionLabel: "Decisión",
      benefitLabel: "Beneficio",
      costLabel: "Costo",
      nextStepsLabel: "Próximas validaciones",
      nextStepsDescription: "Las afirmaciones de seguridad y rendimiento siguen como metas hasta ejecutar la evidencia de integración.",
      stages: [
        { title: "Solicitud del cliente", description: "La interfaz envía intención y una sesión autenticada." },
        { title: "Filtro de seguridad", description: "La validación del token crea contexto confiable de usuario y tenant." },
        { title: "Frontera de servicio", description: "Reglas y controles de propiedad autorizan la operación." },
        { title: "Persistencia con alcance", description: "Las consultas limitan el acceso antes de PostgreSQL." },
      ],
      tradeOffs: [
        { decision: "Usar consultas con alcance de tenant.", benefit: "La propiedad se aplica cerca del acceso a datos.", cost: "Cada camino de consulta requiere cobertura explícita." },
        { decision: "Responder 404 para recursos fuera de alcance.", benefit: "La enumeración revela menos información.", cost: "El diagnóstico exige observabilidad interna más fuerte." },
        { decision: "Empezar con multi-tenancy en schema compartido.", benefit: "Operación y reportes son más simples al inicio.", cost: "El aislamiento depende de controles disciplinados en la aplicación." },
      ],
      nextSteps: [
        { title: "Ejecutar pruebas negativas de tenant", description: "Usar Testcontainers para probar el bloqueo de lecturas y escrituras cruzadas." },
        { title: "Medir consultas de reportes", description: "Evaluar índices, paginación y exportación con datos representativos." },
        { title: "Adjuntar artefactos de CI", description: "Publicar reportes de pruebas y seguridad de ejecuciones reproducibles." },
      ],
    },
    "english-tutor": {
      eyebrow: "Prueba técnica",
      title: "Pedagogía controlada por el backend en POST /chat.",
      intro: "Alineado al backend observado (2026-11-15): reglas y memoria arman el prompt, el LLM configurable genera texto y las políticas validan la salida antes de persistir.",
      architectureLabel: "Flujo de arquitectura",
      architectureDescription: "Cada solicitud de chat recorre un único pipeline FastAPI con análisis de audio opcional.",
      tradeOffsLabel: "Trade-offs",
      decisionLabel: "Decisión",
      benefitLabel: "Beneficio",
      costLabel: "Costo",
      nextStepsLabel: "Próximas validaciones",
      nextStepsDescription: "Puntos abiertos antes de afirmar precisión acústica, resultados pedagógicos formales o privacidad estrictamente local.",
      stages: [
        { title: "Flutter → FastAPI", description: "POST /chat envía texto, idioma y audio base64 opcional hacia routes/chat.py." },
        { title: "Grammar & Speech", description: "GrammarLanguageRouter (5 idiomas) + memoria + SpeechEngine opcional arman TeacherContext." },
        { title: "TeacherBrain", description: "Percepción, reflexión, planificación y ejecución de lesson generan TeacherPrompt." },
        { title: "LLM → Policy → SQL", description: "La salida de LM Studio pasa por validación JSON, OutputPolicy y Sanitizer antes de PostgreSQL." },
      ],
      tradeOffs: [
        { decision: "Mantener TeacherEngine como coordinador de TeacherBrain.", benefit: "Evita autoridad pedagógica dividida entre servicios.", cost: "Reglas y estado de lesson exigen mantenimiento disciplinado." },
        { decision: "Hacer configurables los endpoints LM Studio y STT.", benefit: "Permite ejecución local sin acoplar a un solo host.", cost: "La privacidad depende del despliegue real, no solo de la arquitectura." },
        { decision: "Documentar los límites acústicos de SpeechEngine.", benefit: "Evita prometer medición acústica independiente prematuramente.", cost: "El diagnóstico acústico real sigue pendiente en el roadmap." },
      ],
      nextSteps: [
        { title: "Adjuntar artefactos pytest y CI", description: "Publicar ejecuciones reproducibles y cobertura gramatical por idioma." },
        { title: "Implementar diagnóstico acústico real", description: "Evolucionar análisis basado en evidencia hacia medición acústica independiente." },
        { title: "Auditar matriz de privacidad", description: "Documentar flujos reales entre LM_STUDIO_URL, STT y PostgreSQL." },
      ],
    },
    "portfolio-nexus": {
      eyebrow: "Prueba técnica",
      title: "Entrega estática con narrativa basada en evidencias.",
      intro: "El portfolio separa descubrimiento ligero, carga de casos y artefactos de validación sin perder la exportación estática.",
      architectureLabel: "Flujo de arquitectura",
      architectureDescription: "Metadatos tipados se convierten en rutas estáticas; luego, un runtime estable añade idioma y motion.",
      tradeOffsLabel: "Trade-offs",
      decisionLabel: "Decisión",
      benefitLabel: "Beneficio",
      costLabel: "Costo",
      nextStepsLabel: "Próximos pasos de release",
      nextStepsDescription: "El gate de producción ahora se concentra en browsers, accesibilidad y revisión final de claims.",
      stages: [
        { title: "Registry tipado", description: "Metadatos y loaders lazy definen el conjunto público de proyectos." },
        { title: "Generación estática", description: "Next.js exporta páginas canónicas para todas las rutas conocidas." },
        { title: "Runtime estable", description: "Idioma, motion y navegación montan sin cambiar el árbol raíz." },
        { title: "Gate de evidencia", description: "Pruebas y reportes limitan lo que la interfaz puede afirmar." },
      ],
      tradeOffs: [
        { decision: "Usar exportación totalmente estática.", benefit: "El hosting sigue portátil, rápido y económico.", cost: "Funciones exclusivas de servidor requieren otro servicio." },
        { decision: "Generar rutas estáticas localizadas /[lang].", benefit: "Cada idioma obtiene URL, metadata y hreflang propios.", cost: "El build estático multiplica páginas entre los idiomas soportados." },
        { decision: "Diferir efectos visuales no críticos.", benefit: "La primera viewport protege LCP e interacción.", cost: "Las secciones tardías exigen cuidado con loading y continuidad visual." },
      ],
      nextSteps: [
        { title: "Cerrar QA cross-browser", description: "Ejecutar las jornadas de release en Chromium, Firefox y WebKit." },
        { title: "Auditar teclado y contraste", description: "Validar foco, landmarks, preferencia de movimiento y contraste WCAG." },
        { title: "Revisar cada claim público", description: "Vincular métricas y estados visibles con evidencia reproducible." },
      ],
    },
  },
} as const satisfies Record<Locale, Record<ProjectSlug, CaseStudyTechnicalProofContent>>;
