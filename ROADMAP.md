# 🗺️ Roadmap de Engenharia — Portfolio Nexus (Rumo ao Nível AAA)

> Documento estratégico de evolução de produto e maturidade de engenharia de software para o **Portfolio Nexus**, projetado para consolidar o projeto em estética, performance, acessibilidade, observabilidade e código limpo.
>
> **Alinhamento oficial:** o acompanhamento operacional por sprint e a matriz de execução detalhada vivem em [`docs/PORTFOLIO_NEXUS_ROADMAP_PRODUCTION.md`](./docs/PORTFOLIO_NEXUS_ROADMAP_PRODUCTION.md). Toda afirmação pública deve seguir [`docs/CLAIMS_REGISTER.md`](./docs/CLAIMS_REGISTER.md) — o termo **Nível AAA** é usado apenas como meta interna de qualidade, nunca como autoavaliação pública sem evidência.

---

## 🎯 Definição Interna de "Nível AAA"
1. **Performance Comprovada:** LCP mobile observado em `1.689 s` na URL pública em 2026-12-08 e `CLS 0.000` nessa medição; resultados e escopo em `docs/evidence/portfolio-nexus/lighthouse.md`.
2. **Confiabilidade Técnica:** Automação de lint, tipagem estrita, testes unitários (Vitest), testes E2E (Playwright) e profiling de motion com CI bloqueando regressões.
3. **Observabilidade em Produção:** Métricas reais de visitantes (Vercel Web Analytics + Speed Insights ativos) e evolução opcional para monitoramento de erros (Sentry) e analytics de funil (PostHog).
4. **Documentação de Arquitetura & Evidências:** ADRs estruturadas em `docs/adr/`, registro de claims em `docs/CLAIMS_REGISTER.md` e dossiês em `docs/evidence/`.
5. **Diferenciação Tecnológica (Pós-Release Gate):** Interatividade 3D sob demanda (Three.js/R3F) e inteligência artificial contextual no Terminal, sujeitas à Regra de Complexidade.

---

## ✅ Fase 1: Fundação, Higiene Técnica & UX (Concluída)
- [x] **Arquitetura Server/Client Component estrita:** Next.js 16 App Router com separação limpa de responsabilidades e exportação estática integral (35 rotas estáticas entre `(default)` e `/en`, `/pt`, `/es`).
- [x] **Tratamento de Erros e Resiliência:** Páginas de erro e fallback nativas (`app/not-found.tsx`, `app/error.tsx`, `app/global-error.tsx`).
- [x] **Acessibilidade Base (a11y):** Suporte nativo à media query `prefers-reduced-motion` no CSS, GSAP, Framer Motion, Lenis Smooth Scroll e desacoplamento de cursor customizado.
- [x] **Otimização de Assets e Mídia:** Padronização de imagens em WebP e desacoplamento de metadados leves (`features/projects/projects-meta.ts`) dos módulos pesados dos cases.
- [x] **Hub de Contato Direto Zero Custo:** `DirectContactForm` baseado no padrão RFC 6068 (`mailto:`) com cópia formatada para webmail em 1 clique e feedback acessível.
- [x] **Suíte de Testes Automatizados:** Vitest, React Testing Library e jsdom cobrindo hooks (`useReducedMotion`), i18n (`useTranslation`, paridade EN/PT/ES e `routing`) e `DirectContactForm` (3 arquivos / 12 testes).
- [x] **Internacionalização Tríplice Estática (`/[lang]` + SSG):** Rotas estáticas geradas para `/en`, `/pt` e `/es` (mantendo `/` em EN sem redirect), dicionários JSON modulares em `messages/`, `hreflang` + `canonical` + `sitemap.xml` localizados e zero flash de hidratação.
- [x] **Correção de Bugs Visuais:** Correção do loop da esteira de tecnologias (`Stack.tsx`) e padronização do nome do autor em `About.tsx` e `Hero.tsx`.
- [x] **Architecture Decision Records (ADRs):** Estruturação de `docs/adr/` com 5 ADRs documentando decisões técnicas e trade-offs de engenharia.

---

## 🚀 Fase 2: Robustez, Evidência, Performance, CI/CD & QA (Em Andamento — Sprint 6 Ativa)
> **Foco:** Transformar o repositório em um padrão sênior de entrega contínua, prova técnica verificável e qualidade multi-dispositivo antes de qualquer expansão experimental.

### 1. Sprints 0 a 5 — Execução de Produção (Concluídas)
- [x] **Sprint 0 — Baseline, Stack & Números:** Roadmap de produção unificado, stack pública dos 4 projetos e números publicados auditados e confirmados.
- [x] **Sprint 1 — Performance P0 (LCP):** Otimizações iniciais entregues. A evidência bruta arquivada da Sprint 1 registra `LCP 8.452 s` no Lighthouse mobile local; o `1.20 s` citado anteriormente não é reproduzido por esse JSON. A medição atual da URL pública está em `docs/evidence/portfolio-nexus/lighthouse.md`.
- [x] **Sprint 2 — Engineering Evidence:** Dossiês completos em `docs/evidence/` (`portfolio-nexus`, `music-player`, `saas-data-control`, `english-tutor`) e classificação rigorosa de claims.
- [x] **Sprint 3 — Hiring / Conversion UX:** Hero com identidade, função, CTAs principais, Resume em PDF localizado (EN/PT/ES) com preview/download/toast e links diretos.
- [x] **Sprint 4 — Case Study Proof:** Bloco TL;DR de 7 campos e seção de Prova Técnica (`Architecture flow`, `Trade-offs`, `Next steps`) localizados nos 4 cases.
- [x] **Sprint 5 — Motion & Premium UI Polish:** Design tokens em `shared/design-system/tokens.ts` e `styles/globals.css`, auditoria de motion nos 4 cases e script `npm run profile:motion` validado (`docs/evidence/portfolio-nexus/motion-profile.json`).

### 2. Automação de CI/CD (GitHub Actions)
- [x] **Workflow de Pull Request & Push (`.github/workflows/ci.yml`):**
  - Validação estrita de ESLint 9 (`npm run lint`).
  - Verificação de tipos estritos do TypeScript (`npx tsc --noEmit`).
  - Execução automatizada da suíte de testes unitários (`npm run test`).
  - Validação de build estático para GitHub Pages (`npm run build`).
  - Execução automatizada dos testes E2E sobre o export estático `out/` (`npm run test:e2e`) e deploy automático no push.
- [x] **Badges de Status e Versão no Repositório:** Badges reais de CI/CD e stack adicionadas ao `README.md`.

### 3. Testes End-to-End (E2E) com Playwright
- [x] **Testes de Fluxos Críticos (`e2e/core-journeys.spec.ts` — 9 jornadas):**
  - Alternância dos 3 idiomas (`EN -> PT -> ES`) via rotas localizadas (`/pt`, `/es`, `/en`), verificando URL, DOM e atributo `lang`.
  - Preenchimento do formulário de contato e verificação dinâmica da URL `mailto:`.
  - Navegação da Home até o case `/projects/music-player`.
  - Presença dos 7 campos do bloco TL;DR nos 4 cases publicados.
  - Conexão do TL;DR com Prova Técnica (arquitetura, trade-offs e próximos passos) nos 4 cases em EN/PT/ES.
  - Preview em nova aba, download direto e toast feedback do Resume localizado.
  - Prevenção de sobreposição no header mobile e overflow horizontal em `360px` e `390px` nas 7 rotas.
  - Validação de `<main>` único, `<h1>` único por rota e valores `.sr-only` acessíveis em contadores animados.
  - Carregamento direto de rotas estáticas (`/pt`, `/pt/projects/english-tutor`, `/es/contact`) com `canonical`, `hreflang` e navegação preservada no idioma.

### 4. Observabilidade e Telemetria em Produção
- [x] **Real User Monitoring (RUM) & Web Analytics:**
  - `@vercel/speed-insights` integrado em `shared/effects/AppRuntime.tsx`.
  - `@vercel/analytics` integrado em `app/layout.tsx`.
- [ ] **Monitoramento de Exceções com Sentry (Opcional pós-release):**
  - Captura silenciosa de falhas no cliente sem retenção de dados sensíveis (PII-free), respeitando o budget de bundle.
- [ ] **Product Analytics com PostHog (Opcional pós-release):**
  - Análise de funil de visualização de cases e interação com CTAs de contratação.

### 5. Sprint 6 (Concluída) & Sprint 7 (Release Gate Parcial)
- [x] **Sprint 6 — QA, Accessibility, Responsive & i18n (automação e validação física concluídas):**
  - [x] Correção da camada `@layer components` no CSS global e remoção do CTA sobreposto no header mobile dos cases (`ProjectCaseChrome.tsx`), validado em `360px` e `390px`.
  - [x] Correção de `<main>` único (remoção de `<main>` aninhado em `app/(site)/layout.tsx`), `<h1>` único por rota nos 4 cases, contadores acessíveis (`.sr-only` em `Numbers.tsx`) e barra final em `app/robots.ts`.
  - [x] Auditoria de paridade `EN / PT / ES` automatizada no Vitest, migração para rotas estáticas `/[lang]` (`/en`, `/pt`, `/es`) com `hreflang` + `sitemap.xml` multilíngue e correção de strings/ortografia em `Hero.tsx` e `messages/es.json`.
  - [x] Auditoria automatizada Axe-core WCAG 2.2 A/AA (incluindo contraste) nas rotas home, contato, processo e case Portfolio Nexus; sem violações.
  - [x] Jornada de teclado no case longo: link de salto, ordem de Tab, foco visível, travessia sem armadilha e ativação por Enter.
  - [x] Smoke tests em Chromium, Firefox, WebKit (motor do Safari) e emulação mobile Safari/iPhone 14 nas rotas localizadas.
  - [x] Conferência manual final em dispositivos reais, incluindo Safari/iOS, teclado, contraste e estados interativos não cobertos pelo smoke test; PASS reportado pelo responsável.
  - [x] Matriz física: iPhone 11 / iOS 27.2 / Safari Mobile e Samsung Galaxy M14 / Android 15 (One UI 7) / Chrome 158; status visual/touch e teclado/acessibilidade PASS nos dois.
- [ ] **Sprint 7 — Production Release Gate & Post-release Validation:**
  - [x] Pipeline local no worktree passou após as correções: lint, TypeScript, 12 Vitest, build (35 páginas) e 22 E2E.
  - [x] GitHub Actions do commit `0c7283b`: quality/types/tests, static export, E2E e deploy do GitHub Pages passaram.
  - [x] Revisão dos claims e SEO; corrigidos OG/Twitter image ausente, sitemap/robots com host errado e título duplicado do case Portfolio Nexus. E2E valida metadados, JSON-LD e imagens.
  - [x] Lighthouse executado no build local e artefatos registrados; mobile `75 / LCP 8.339 s`, desktop `95 / LCP 1.491 s`. A discrepância do servidor está documentada e o gate mobile continua pendente.
  - [x] Lighthouse da URL pública antes das correções SEO: mobile `99 / LCP 1.689 s`, sem erros de console; resultado histórico substituído pelas medições pós-deploy abaixo.
  - [x] Deploy das correções no domínio confirmado; `robots.txt`, sitemap, canonical e imagem Open Graph conferidos ao vivo.
  - [x] Previews sociais validados via WhatsApp, LinkedIn Post Inspector e X Card Validator; renderização do card 1200x630 e metadados traduzidos em `/pt`, `/en` e `/es` PASS, conforme responsável.
  - [x] Contato testado em produção: e-mail recebido, confirmação visível e anunciada por `aria-live`, conforme responsável.
  - [x] Analytics em produção: page views e conversão de contato conferidos no painel, conforme responsável.
  - [x] Lighthouse pós-deploy: desktop `100 / LCP 0.6 s`; mobile `91 / LCP 3.5 s` e `91 / 3.3 s` em duas medições. A otimização futura de mídia/LCP mobile foi registrada como débito técnico menor, conforme decisão do responsável; o limite de LCP < 2.5 s e o claim de Performance >= 95 seguem não atendidos.

---

## 🔮 Fase 3: Engenharia Avançada & Diferenciação (Pós-Release Gate)
> **Foco:** Diferenciação tecnológica após o fechamento das Sprints 6 e 7, obedecendo à Regra de Complexidade em `docs/PORTFOLIO_NEXUS_ROADMAP_PRODUCTION.md` para não degradar LCP, CLS ou TBT.

### 1. Nexus AI Assistant (Evolução do Terminal)
- [ ] **Assistente Contextual no Terminal (`Terminal.tsx`):**
  - Evolução opcional do terminal interativo atual para consultas estruturadas ou RAG leve sobre trajetória profissional, decisões arquiteturais dos cases e competências técnicas.
- [ ] **Modo de Acessibilidade por Voz (Experimental):**
  - Navegação opcional por comando de voz com Web Speech API e fallback completo por teclado.

### 2. 3D WebGL Shader Lab (Three.js & React Three Fiber)
- [ ] **Módulo Interativo de Shaders Sob Demanda:**
  - Shaders GLSL customizados e partículas com Three.js/R3F (`three`, `@react-three/fiber` e `@react-three/drei` já presentes nas dependências), montados apenas via importação dinâmica, com fallback para GPU fraca e `prefers-reduced-motion`.
- [ ] **Sandbox Interativa nos Cases:**
  - Experiências interativas leves nos cases (ex.: Music Player e SaaS Data Control) sem impacto no carregamento inicial da Home.

### 3. Design System Vivo & Documentação Visual
- [ ] **Storybook / Catálogo Isolado:**
  - Catálogo de componentes atômicos (`LanguageSwitcher`, `DirectContactForm`, `ProjectCard`, `CaseStudySummary`, `CaseStudyTechnicalProof`) documentando tokens, estados e regressão visual.

---

## 📌 Matriz de Priorização Consolidada

| Iniciativa / Entregável | Impacto | Esforço | Status Atual | Fase / Sprint |
| :--- | :---: | :---: | :---: | :--- |
| ADRs (`docs/adr/`) e Fundação SSG + i18n | 🔴 Alto | 🟢 Baixo | **Concluído** | Fase 1 |
| Pipeline de CI/CD (`.github/workflows/ci.yml`) + Badges | 🔴 Alto | 🟢 Baixo | **Concluído** | Fase 2 / CI |
| Testes E2E com Playwright (`22/22` testes no CI) | 🔴 Alto | 🟡 Médio | **Concluído** | Fase 2 / E2E |
| Sprints 0–5 (LCP, Evidências, UX, Proof, Tokens & Motion) | 🔴 Alto | 🟡 Médio | **Concluído** | Fase 2 / Sprints 0–5 |
| Telemetria RUM & Analytics (`@vercel/speed-insights` + `@vercel/analytics`) | 🟡 Médio | 🟢 Baixo | **Concluído** | Fase 2 / Observabilidade |
| QA, Acessibilidade, Responsividade & i18n | 🔴 Alto | 🟡 Médio | **Concluído — inclui PASS físico reportado em iOS e Android** | Fase 2 / Sprint 6 |
| Production Release Gate & Validação Pós-Release | 🔴 Alto | 🟢 Baixo | **Parcial — integrações PASS; débito menor de LCP mobile registrado** | Fase 2 / Sprint 7 |
| Débito pós-release: otimização de mídia/renderização e LCP mobile (LCP medido 3.3–3.5 s; causa não confirmada) | 🟡 Médio | 🟡 Médio | **Backlog menor aceito; target continua não atingido** | Fase 2 / Pós-release |
| Monitoramento de Erros / Funil (Sentry / PostHog) | 🟡 Médio | 🟢 Baixo | **Opcional** | Pós-Release |
| Nexus AI Assistant no Terminal | 🟣 Extraordinário | 🔴 Alto | **Planejado** | Fase 3 |
| WebGL 3D Shader Lab sob demanda (Three.js/R3F) | 🟣 Extraordinário | 🔴 Alto | **Planejado** | Fase 3 |
| Design System Isolado (Storybook) | 🟡 Médio | 🟡 Médio | **Planejado** | Fase 3 |
