# Portfolio Nexus

Portfólio técnico e estudos de caso de **Vanderlei Vidor** (Full Stack / Product Engineer), construído com **Next.js 16 (App Router)**, **React 19**, **TypeScript 5** e **exportação estática integral** (`output: "export"`).

[![CI - Quality, Build & Deploy](https://github.com/vanderlei-vidor/portfolio-aaa/actions/workflows/ci.yml/badge.svg)](https://github.com/vanderlei-vidor/portfolio-aaa/actions/workflows/ci.yml)
![Next.js 16.2](https://img.shields.io/badge/Next.js-16.2-000000?logo=next.js&logoColor=white)
![React 19](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)
![TypeScript 5](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Vitest 12 tests](https://img.shields.io/badge/Vitest-12_tests-6E9F18?logo=vitest&logoColor=white)
![Playwright 22 E2E](https://img.shields.io/badge/Playwright-22_E2E-2EAD33?logo=playwright&logoColor=white)
![Sprint 7](https://img.shields.io/badge/Status-Sprint_7_(Fechamento)-475569)
[![MIT License](https://img.shields.io/badge/License-MIT-green)](./LICENSE)

> **Nota de nomenclatura:** o produto chama-se **Portfolio Nexus**. O slug do repositório GitHub (`vanderlei-vidor/portfolio-aaa`) foi mantido para preservar URLs externas, histórico de CI e publicação no GitHub Pages (ver [ADR-0006](./docs/adr/0006-topologia-dual-deploy-vercel-e-github-pages.md)).

---

## Ambientes Publicados (Dual-Deploy)

- **Produção canônica (Vercel):** https://portfolio-nexus-six.vercel.app/ — origem usada em `canonical`, `robots.txt`, `sitemap.xml` e Open Graph, com `@vercel/analytics` e `@vercel/speed-insights`.
- **Espelho CI/CD em subpath (GitHub Pages):** `/portfolio-aaa/` — publicado pelo workflow [`.github/workflows/ci.yml`](./.github/workflows/ci.yml) com `GITHUB_PAGES=true` e `NEXT_PUBLIC_BASE_PATH=/portfolio-aaa`.

## Arquitetura & Escopo

- **35 entradas estáticas geradas (`output: "export"`):** 32 arquivos HTML em `out/` cobrindo rotas raiz (`/`), `/en`, `/pt`, `/es`, contato, processo, 4 estudos de caso (`music-player`, `saas-data-control`, `english-tutor`, `portfolio-nexus`), `robots.txt`, `sitemap.xml`, ícones e fallbacks.
- **i18n estático em EN / PT / ES:** dicionários em `messages/`, `hreflang`, `canonical`, `sitemap.xml` multilíngue e teste de paridade automatizado.
- **Acessibilidade:** referência formal **`WCAG 2.2 AA`** auditada via `@axe-core/playwright` em 6 rotas, navegação por teclado validada e respeito a `prefers-reduced-motion` em CSS, GSAP, Framer Motion e Lenis. *(O termo "AAA" é usado apenas internamente como régua de acabamento de produto, nunca como selo WCAG AAA.)*
- **Contato zero backend:** formulário client-side baseado em `mailto:` (RFC 6068) com cópia formatada em 1 clique e feedback acessível ([ADR-0002](./docs/adr/0002-zero-runtime-direct-contact-mailto-vs-api.md)).
- **Ativos enxutos:** `public/` com **1,62 MiB** (32 arquivos) após remoção de vídeos não referenciados (~90,05 MiB) e remoção de dependências 3D sem uso (`three`, `@react-three/fiber`, `@react-three/drei`).

## Estrutura do Projeto

- `app/` — rotas App Router (`(default)` e `/[lang]`), `robots.ts`, `sitemap.ts` e páginas de erro/fallback.
- `features/` — módulos por domínio (`home`, `process`, `projects` e os 4 cases).
- `shared/` — i18n, layout raiz, SEO/JSON-LD, tokens (`shared/design-system/tokens.ts`), hooks e utilitários (`withBasePath`).
- `messages/` — dicionários de tradução `en.json`, `pt.json` e `es.json`.
- `public/` — imagens WebP otimizadas, texturas e currículos localizados (`resume-{en,pt,es}.pdf`).
- `e2e/` — 5 specs Playwright (22 execuções entre Chromium, Firefox, WebKit e Mobile Safari).
- `scripts/` — servidor estático para testes locais/CI (`serve-static.mjs`) e profiler de motion (`profile-case-motion.mjs`).
- `docs/` — ADRs, registro de claims, evidências brutas e histórico de produção.

## Como Executar Localmente

Pré-requisito: **Node.js 24.x** (definido em `package.json` e `.github/workflows/ci.yml`).

```bash
npm ci
npm run dev
```

### Validação completa (mesmos gates do CI)

```bash
npm run lint
npx tsc --noEmit
npm run test

# Build raiz (simula Vercel)
npm run build

# Build em subpath (simula GitHub Pages)
GITHUB_PAGES=true NEXT_PUBLIC_BASE_PATH=/portfolio-aaa npm run build
touch out/.nojekyll

# E2E sobre o export estático em subpath
E2E_STATIC_EXPORT=true NEXT_PUBLIC_BASE_PATH=/portfolio-aaa npm run test:e2e
```

No Windows PowerShell 5.1:

```powershell
$env:GITHUB_PAGES = "true"; $env:NEXT_PUBLIC_BASE_PATH = "/portfolio-aaa"; npm run build
$env:E2E_STATIC_EXPORT = "true"; $env:NEXT_PUBLIC_BASE_PATH = "/portfolio-aaa"; npm run test:e2e
```

## Scripts Disponíveis

| Script | Finalidade |
| :--- | :--- |
| `npm run dev` | Ambiente de desenvolvimento local |
| `npm run build` | Export estático de produção (`out/`) |
| `npm run lint` | Validação com ESLint 9 |
| `npm run test` | Testes unitários e de paridade i18n com Vitest (12 testes) |
| `npm run test:e2e` | Suíte Playwright (22 testes: a11y, fluxos, teclado, SEO e cross-browser) |
| `npm run profile:motion` | Medição de CLS, tarefas longas e movimento reduzido nos 4 cases |

## Governança Técnica & Evidências

- **Roadmap ativo (Trilhas 1–4 / Sprint 7):** [`ROADMAP.md`](./ROADMAP.md)
- **Histórico operacional Sprints 0–7:** [`docs/PORTFOLIO_NEXUS_ROADMAP_PRODUCTION.md`](./docs/PORTFOLIO_NEXUS_ROADMAP_PRODUCTION.md)
- **Política e status de claims públicos:** [`docs/CLAIMS_REGISTER.md`](./docs/CLAIMS_REGISTER.md)
- **Architecture Decision Records (ADR-0001 a ADR-0006):** [`docs/adr/`](./docs/adr/)
- **Evidências e relatórios Lighthouse:** [`docs/evidence/portfolio-nexus/lighthouse.md`](./docs/evidence/portfolio-nexus/lighthouse.md)

### Status atual de performance (home — Vercel pós-deploy, 2026-12-08)

- **Desktop:** Performance `100` · LCP `0.6 s` · TBT `0 ms` · CLS `0`
- **Mobile:** Performance `91` · LCP `3.5 s` (rerun `3.3 s`) · `TTFB 70 ms` · `elementRenderDelay 896 ms` · CLS `0` — **meta de LCP ≤ 2,5 s ainda em aberto** (alvo principal da Trilha 2 no [`ROADMAP.md`](./ROADMAP.md)).

## Licença

Distribuído sob a licença **MIT**. Consulte [`LICENSE`](./LICENSE).
