# Roadmap de Engenharia — Portfolio Nexus

> **Documento único de execução ativa** (atualizado em **2026-12-26**).
>
> **Status:** Sprints 0–6 concluídas · **Sprint 7 em fechamento** (deploy ativo em **Vercel** e **GitHub Pages**, com LCP mobile acima da meta de 2,5 s e dívidas de higiene/documentação mapeadas para fechamento controlado).
>
> **Registro histórico e políticas:** o log operacional detalhado das Sprints 0–7 vive em [`docs/PORTFOLIO_NEXUS_ROADMAP_PRODUCTION.md`](./docs/PORTFOLIO_NEXUS_ROADMAP_PRODUCTION.md). Afirmações públicas seguem [`docs/CLAIMS_REGISTER.md`](./docs/CLAIMS_REGISTER.md), decisões arquiteturais vivem em [`docs/adr/`](./docs/adr/) e evidências brutas em [`docs/evidence/`](./docs/evidence/).
>
> **Posicionamento:** `WCAG 2.2 AA` é a referência formal auditada. O termo "AAA" é usado apenas internamente como régua de acabamento de produto, nunca como selo público de conformidade WCAG AAA.

---

## 1. Arquitetura de Publicação (Dual-Deploy Ativo)

O site está **simultaneamente em produção em dois ambientes estáticos** (`output: "export"`). Nenhuma melhoria deste roadmap pode quebrar qualquer um dos dois:

| Ambiente | Origem / Base Path | Mecanismo | Observações |
| :--- | :--- | :--- | :--- |
| **Vercel (canônico)** | `https://portfolio-nexus-six.vercel.app/` (`/`) | Deploy raiz Next.js | URL canônica (`robots.txt`, `sitemap.xml`, OG); `@vercel/analytics` e `@vercel/speed-insights` ativos. |
| **GitHub Pages** | `/portfolio-aaa` (subpath) | [`.github/workflows/ci.yml`](./.github/workflows/ci.yml) | Build com `GITHUB_PAGES=true`, `NEXT_PUBLIC_BASE_PATH=/portfolio-aaa` e `out/.nojekyll`. |

> **Regra de ouro:** todo asset em `public/`, link interno, PDF de currículo, imagem de case e vídeo deve funcionar tanto na raiz (`/`) quanto sob subpath (`/portfolio-aaa`) usando `withBasePath(...)` e rotas localizadas preservadas.

---

## 2. Baseline Verificado (Referência Anti-Regressão)

Valores conferidos diretamente no repositório em **2026-12-26** (atualizado após PRs 1.1–1.3 em **2026-12-30**) para comparação antes/depois de cada trilha:

| Dimensão | Baseline atual | Fonte verificada |
| :--- | :--- | :--- |
| **Stack principal** | Next.js `16.2.6`, React `19.2.4`, TypeScript `5`, Tailwind CSS `4.3` | `package.json` |
| **Dependências mortas / sobrepostas** | `three`, `@react-three/fiber`, `@react-three/drei` **removidos** (2026-12-30, −54 pacotes); pendente avaliar `react-icons` (7 arquivos) e `framer-motion` (11 usos) junto a `gsap` (225) e `lenis` | Varredura estática |
| **Assets em `public/`** | **1,62 MiB (32 arquivos)** após remoção dos 4 vídeos não referenciados (~90,05 MiB), `models/` vazio e 5 SVGs starter. `textures/noise-webp.webp` (807 KB) **usado em 7 componentes** — candidato a otimização futura, não órfão | `public/` |
| **Export estático local** | 32 arquivos HTML em `out/` (inclui fallback `404` / `_not-found`), rotas `(default)` + `/en`, `/pt`, `/es` | `out/` e `app/` |
| **Testes automatizados** | Vitest: 3 arquivos / 12 testes (`it`); Playwright: 5 specs (`a11y-audit` em 6 rotas, `cross-browser-smoke` em Chromium/Firefox/WebKit/iPhone 14, `core-journeys`, `keyboard-navigation`, `seo-release-gate`) | `shared/`, `features/`, `e2e/` |
| **Lighthouse pós-deploy (Vercel — Home)** | Desktop (2026-12-08, JSON): `100` · LCP `0.6 s` · TBT `0 ms` · CLS `0`<br>Mobile pós-`8b8ea57` (2026-12-30, DevTools 13.6.0): **`100` · FCP `1.1 s` · LCP `1.1 s` · TBT `80 ms` · CLS `0` · SI `1.1 s`** *(baseline anterior: 91 / LCP 3.3–3.5 s)* | `docs/evidence/portfolio-nexus/lighthouse.md` |
| **Documentação e segurança** | `README.md`, `LICENSE` (MIT), `CLAIMS_REGISTER.md` (35 rotas) e `ADR-0006` (dual-deploy) sincronizados; pendentes `vercel.json`, `.github/dependabot.yml` e `SECURITY.md` (Trilha 4) | Raiz e `docs/` |
| **Design System** | `shared/design-system/tokens.ts` ativo; `shared/ui/` possui 2 arquivos (`index.ts`, `LanguageSwitcher.tsx`) | `shared/` |

---

## 3. Protocolo Anti-Regressão (Obrigatório em Toda Mudança)

Como o portfólio está no ar na **Vercel** e no **GitHub Pages**, **nenhuma trilha é considerada concluída** sem passar por este gate:

### Antes de mesclar (PR / local)
- [ ] `npm run lint` sem erros.
- [ ] `npx tsc --noEmit` sem erros.
- [ ] `npm run test` (Vitest) passando.
- [ ] **Build Raiz (simulando Vercel):** `npm run build` limpo (sem `NEXT_PUBLIC_BASE_PATH`).
- [ ] **Build Subpath (simulando GitHub Pages):** `GITHUB_PAGES=true NEXT_PUBLIC_BASE_PATH=/portfolio-aaa npm run build` limpo + `out/.nojekyll`.
- [ ] **E2E sobre export estático (`npm run test:e2e`)** verde no subpath (como no CI) — cobrindo rotas EN/PT/ES, `mailto:`, Resume PDF preview/download, header mobile sem overflow, Axe-core `WCAG 2.2 AA`, navegação por teclado, cross-browser smoke (Chromium, Firefox, WebKit, iPhone 14) e `seo-release-gate`.
- [ ] **Assets e mídias:** ao mover/comprimir qualquer vídeo ou imagem, validar HTTP 200 e reprodução/exibição em preview antes de remover o arquivo original.
- [ ] **Motion:** rodar `npm run profile:motion` quando alterar `Hero`, `AppRuntime`, `SmoothScroll`, `PageTransition` ou componentes de case.

### Depois do deploy (Vercel + GitHub Pages)
- [ ] **Vercel (`https://portfolio-nexus-six.vercel.app/`):** HTTP 200 em `/`, `/en/`, `/pt/`, `/es/`, `/contact/`, `/process/` e nos 4 cases; `robots.txt`, `sitemap.xml`, OG image e PDFs de currículo respondendo; zero erros de console; `@vercel/analytics` e `@vercel/speed-insights` ativos.
- [ ] **GitHub Pages (`/portfolio-aaa/`):** workflow `CI - Quality, Build & Deploy` verde; assets `_next/`, imagens, vídeos e PDFs carregando sem 404 sob o prefixo `/portfolio-aaa`.
- [ ] **Rollback rápido:** mudanças de alto impacto (vídeos, remoção de deps, CSP/headers, `Hero`/`AppRuntime`) devem ser feitas em **PRs pequenos e isolados** — um PR por assunto, nunca misturando refactor + assets + headers.

---

## 4. Plano de Execução — 4 Trilhas para Fechar a Sprint 7

Cada trilha é pequena, reversível e tem critério binário de conclusão (*Definition of Done*).

### Trilha 1 — Higiene de Repositório, Coerência & Assets (Prioridade P0)
> **Objetivo:** eliminar contradições entre o código real e a imagem pública do repositório, sem alterar UX ou quebrar nenhum dos dois deploys.

- [ ] **1.1 Limpeza de dependências (PR isolado):**
  - [x] Remover `three`, `@react-three/fiber` e `@react-three/drei` (0 imports no código; −54 pacotes). Se um experimento 3D for retomado no futuro, entra numa branch dedicada.
  - [ ] Auditar `react-icons` (7 arquivos) e avaliar migração para `lucide-react` para reduzir dependência duplicada.
  - [ ] Avaliar se `framer-motion` (11 usos) pode ser consolidado ou justificado via ADR junto a `gsap` (225 usos) e `lenis`.
- [x] **1.2 Limpeza de `public/` sem regressão (PR isolado):**
  - [x] Remover `public/models/` (vazio) e os 5 SVGs starter não referenciados (`file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg`).
  - [x] **Preservar** `public/textures/noise-webp.webp` (807 KB) — **confirmado uso em 7 arquivos** (`EcosystemHero.tsx` e 6 seções de `music-player`). Avaliar substituição futura por tile leve / CSS SVG data URI mantendo o mesmo visual.
  - [x] Remover do Git/export os **4 vídeos não referenciados (~90,05 MiB)** em `public/projects/{english-tutor,music-player}/videos/` (`public/` caiu para **1,62 MiB / 32 arquivos**).
- [x] **1.3 Coerência documental (PR isolado):**
  - [x] Reescrever [`README.md`](./README.md) com tom sóbrio de engenharia (removido SVG animado externo, badges e métricas atualizados para Sprint 7 / 35 rotas / 12 Vitest / 22 E2E; nomenclatura `portfolio-aaa` × `Portfolio Nexus` documentada).
  - [x] Adicionar arquivo [`LICENSE`](./LICENSE) (MIT).
  - [x] Atualizar [`docs/CLAIMS_REGISTER.md`](./docs/CLAIMS_REGISTER.md) (contagem atualizada para 35 entradas estáticas / 32 HTMLs e status dual-deploy).
  - [x] Criar [ADR-0006](./docs/adr/0006-topologia-dual-deploy-vercel-e-github-pages.md) documentando a arquitetura **dual-deploy** (Vercel canônico + GitHub Pages subpath) e trade-offs (incluindo limitação de HTTP headers no GitHub Pages).
  - [x] Manter este `ROADMAP.md` como única fonte ativa de execução; [`docs/PORTFOLIO_NEXUS_ROADMAP_PRODUCTION.md`](./docs/PORTFOLIO_NEXUS_ROADMAP_PRODUCTION.md) permanece como registro histórico das Sprints 0–7.

**Definition of Done (Trilha 1):** `package.json` sem deps mortas, `public/` sem lixo órfão nem vídeos crus pesados, `README.md` e `CLAIMS_REGISTER.md` 100% fiéis ao CI e ao build, e ambos os deploys verdes sem 404.

---

### Trilha 2 — Performance Mobile: Fechar o Gate da Sprint 7 (Prioridade P0)
> **Objetivo:** resolver a causa real do LCP mobile (`3.3–3.5 s`) em vez de chutar otimizações de imagem.

O JSON bruto pós-deploy mostra **`TTFB = 70 ms`**, **`unused JS ≈ 20 KiB`** e **`elementRenderDelay = 896 ms`**. O gargalo atual está no **atraso de renderização no cliente** (caminho crítico do `Hero`, fontes, hidratação e camada global em `shared/effects/AppRuntime.tsx`), não em rede ou mídia.

- [x] **2.1 Diagnóstico causal:** causa raiz confirmada via JSONs brutos (`gsap` / `ScrollTrigger.refresh()` no mount global de `SmoothScroll.tsx` consumindo `1152–1185 ms` de main thread no mobile + `.animate-hero-text` no elemento LCP `<p>` do Hero).
- [x] **2.2 Correção cirúrgica (`8b8ea57`):** ticker GSAP/Lenis restrito a `!touch && !reduced-motion`, `ScrollTrigger.refresh()` protegido por `getAll().length > 0` e adiado via `requestIdleCallback`, `HeroInteractiveLayer` desativado em touch/reduced-motion e `.animate-hero-text` removido do subtítulo LCP. Mobile DevTools pós-deploy subiu para **`100 / LCP 1.1 s / CLS 0`**.
- [x] **2.3 Budget de regressão no CI:** [`scripts/check-bundle-budget.mjs`](./scripts/check-bundle-budget.mjs) (`npm run check:budget`) integrado ao `.github/workflows/ci.yml` (Home gzip: JS ≤ `360 KiB`, CSS ≤ `24 KiB`).
- [ ] **2.4 Revalidação com artefatos JSON:** arquivar **3 execuções consecutivas** de Lighthouse CLI mobile + 1 desktop pós-deploy em `docs/evidence/portfolio-nexus/` para promover o claim a `Verified`.

**Definition of Done (Trilha 2):**
- **Mobile (mediana das 3 execuções pós-deploy):** `LCP ≤ 2.5 s`, `CLS ≤ 0.05`, `TBT ≤ 200 ms`, `Accessibility = 100`.
- **Desktop:** `Performance ≥ 95`, `LCP ≤ 1.5 s`, `CLS ≤ 0.05`.
- **Campo (Core Web Vitals / Vercel Speed Insights):** acompanhar `LCP ≤ 2.5 s`, `INP ≤ 200 ms`, `CLS ≤ 0.1` no p75 após coleta suficiente de tráfego real.
- Nenhum regression visual ou funcional nos dois hosts.

---

### Trilha 3 — Prova Técnica nos Cases & Experiência de Contratação (Prioridade P1)
> **Objetivo:** eliminar ambiguidade de maturidade ("validation in progress") e encurtar o caminho até evidências reais de engenharia.

- [ ] **3.1 Modelo único de maturidade em 3 eixos** nos 4 cases (`Music Player`, `SaaS Data Control`, `English Tutor`, `Portfolio Nexus`), localizado em EN/PT/ES:
  - **Implementação:** `Em produção` | `Implementado` | `Protótipo / PoC` | `Conceito`
  - **Testes & CI:** `Automatizado (CI)` | `Testes locais` | `Parcial` | `Não aplicável`
  - **Evidência pública:** `Verificada (linkável)` | `Documentada` | `Em coleta`
  - *(Progresso 2026-12-30: **Music Player / OHÙN** e **AI Polyglot Tutor** (`/projects/english-tutor`) atualizados com os 3 eixos em EN/PT/ES, `CLAIMS_REGISTER.md` e dossiês de claims sincronizados; pipeline `POST /chat` interativo e `DeviceMockup` enxuto no Tutor; aguardando READMEs de `SaaS Data Control` e revisão final de `Portfolio Nexus`.)*
- [ ] **3.2 Evidência linkável real:** anexar links verificáveis (commits, PRs, relatórios de teste, badges de CI ou demos) onde existirem nos repositórios de origem. Onde não houver prova pública ainda, declarar honestamente como `Designed` / `PoC` conforme `docs/CLAIMS_REGISTER.md`.
- [ ] **3.3 Revisão de fluxo de recrutamento (teste dos 30 segundos):** validar na Home e nos cases que um Tech Lead encontra sem caçar: posicionamento/vaga alvo, stack principal, 3 decisões técnicas reais com trade-off e alternativa descartada, links de código, currículo (EN/PT/ES) e contato.
- [ ] **3.4 Cobertura de paridade i18n:** garantir que qualquer alteração de texto/status dos cases atualize `messages/en.json`, `messages/pt.json` e `messages/es.json` com teste de paridade verde.

**Definition of Done (Trilha 3):** os 4 cases exibem maturidade clara nos 3 eixos em EN/PT/ES, zero afirmação sem lastro em `docs/CLAIMS_REGISTER.md` e E2E (`core-journeys` + `a11y-audit` + `seo-release-gate`) passando.

---

### Trilha 4 — Segurança, Manutenção Contínua & Higiene de CI (Prioridade P1)
> **Objetivo:** demonstrar cuidado operacional pós-deploy proporcional a um site estático.

- [ ] **4.1 Security Headers na Vercel (`vercel.json`):** versionar `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `X-Frame-Options` / `frame-ancestors` e **CSP validada** em preview garantindo que `@vercel/analytics`, `@vercel/speed-insights`, fontes e PDFs continuem funcionando sem bloqueio. Documentar explicitamente na ADR que o **GitHub Pages não permite customização de headers HTTP de resposta** (limitação conhecida da plataforma).
- [ ] **4.2 Manutenção de dependências:** adicionar `.github/dependabot.yml` cobrindo `npm` e `github-actions` (PRs agrupados/semanais) + checagem de auditoria (`npm audit --audit-level=high`) no CI (inicialmente informativa antes de virar bloqueante).
- [ ] **4.3 `SECURITY.md` enxuto:** canal direto para reporte responsável de vulnerabilidades e escopo do site estático.
- [ ] **4.4 Verificação de links externos e downloads:** estender o E2E (ou job separado no CI para não deixar PR flakey por rede) verificando PDFs de currículo (`resume-en/pt/es.pdf`) e links críticos (GitHub, LinkedIn, demos) — e manter verificação de links internos 100% bloqueante em todo PR.

**Definition of Done (Trilha 4):** `vercel.json` testado em produção sem quebrar Analytics/Speed Insights/mídia, headers conferidos via `curl -I` na Vercel, Dependabot ativo e `SECURITY.md` publicado.

---

## 5. Fora de Escopo (Non-Goals Explícitos)

Decisão consciente para manter foco, velocidade e qualidade de engenharia:

| Iniciativa | Decisão | Motivo objetivo |
| :--- | :---: | :--- |
| **Assistente IA no Terminal** | Adiado | Não resolve nenhum problema real de avaliação técnica antes de fechar performance e prova dos cases. |
| **Three.js / WebGL / 3D nos cases** | Adiado | Sem uso real hoje; aumenta bundle e risco de regressão em mobile. Deps atuais serão removidas na Trilha 1. |
| **Storybook / catálogo isolado** | Adiado | `shared/ui/` tem apenas 2 arquivos hoje. Reavaliar só quando o Design System passar de ~10–15 primitivos reutilizáveis. |
| **Sentry** | Adiado | Site estático com poucos fluxos de cliente; avaliar somente se erros reais aparecerem em produção e justificarem custo de bundle. |
| **PostHog** | Adiado | `@vercel/analytics` + `@vercel/speed-insights` já cobrem page views, conversão e RUM para o volume atual. |
| **Backend dinâmico / SSR** | Fora de escopo | `output: "export"` atende 100% dos requisitos com menor custo, maior resiliência e compatibilidade com GitHub Pages. |
| **Conformidade WCAG AAA no site todo** | Fora de escopo | Alinhado à recomendação do W3C: padrão formal é `WCAG 2.2 AA`; "AAA" permanece apenas meta interna de acabamento. |

---

## 6. Matriz Consolidada

| Trilha | Prioridade | Risco de Regressão | Gate Principal | Status |
| :--- | :---: | :---: | :--- | :---: |
| **Sprints 0–6 (Fundação, Evidências, UX, Tokens, QA/a11y)** | — | — | CI + E2E + validação física iOS/Android | **Concluído** |
| **Trilha 1 — Higiene, Assets & Coerência Docs** | P0 | Baixo | PRs isolados + Dual-Deploy Gate (Vercel + GH Pages) | **Concluída (`e55f040`)** *(itens opcionais: `react-icons` / `framer-motion`)* |
| **Trilha 2 — LCP Mobile (`elementRenderDelay`)** | P0 | Baixo | 3× Lighthouse CLI mobile + bundle budget no CI | **Quase fechada (`8b8ea57`)** *(DevTools: 100 / LCP 1.1 s; resta arquivar 3× JSON CLI)* |
| **Trilha 3 — Prova nos Cases (3 eixos + links)** | P1 | Baixo | Paridade EN/PT/ES + E2E + `CLAIMS_REGISTER.md` | **Pendente** |
| **Trilha 4 — Segurança & Manutenção (Headers/Dependabot)** | P1 | Médio (CSP) | Preview Vercel + `curl -I` + Analytics/Speed Insights OK | **Pendente** |

---

## 7. Critério de Encerramento da Sprint 7

A Sprint 7 é encerrada oficialmente quando as **Trilhas 1 a 4** estiverem concluídas com:

1. **Zero regressão** comprovada em **Vercel** e **GitHub Pages**.
2. **Mediana LCP mobile ≤ 2.5 s** e **CLS ≤ 0.05** em evidência JSON arquivada pós-deploy.
3. **Nenhum claim público** excedendo o que está verificado em [`docs/CLAIMS_REGISTER.md`](./docs/CLAIMS_REGISTER.md).
4. **Repositório limpo** (sem deps mortas, sem vídeos/assets órfãos, `README.md` e `LICENSE` alinhados à realidade).
