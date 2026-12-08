# Portfolio Nexus Validation Evidence

## Escopo

Este arquivo registra comandos usados para validar o Portfolio Nexus em ambiente local.

## Última Execução Local

Data local: 2026-12-08

| Comando | Estado | Observação |
|---|---|---|
| `npx tsc --noEmit` | Passed | Tipagem TypeScript validada. |
| `npm run lint` | Passed | ESLint sem erros. |
| `npm run test` | Passed | 12 testes unitários passando. |
| `npm run build` | Passed | Next gerou 35 páginas estáticas (`(default)` + `/en`, `/pt`, `/es`). |
| `npm run test:e2e` | Passed | 22 testes E2E passando localmente; o CI do commit `9fe33b8` também aprovou lint, tipos, Vitest, build, E2E e deploy. |

## Evidência de Build

O build de produção reportou 35 rotas geradas:

- `/` e `/en`, `/pt`, `/es`
- `/contact` e `/en/contact`, `/pt/contact`, `/es/contact`
- `/contact_page`
- `/process` e `/en/process`, `/pt/process`, `/es/process`
- `/projects/[slug]` (4 cases) e `/[lang]/projects/[slug]` (12 rotas localizadas em `en`, `pt`, `es`)
- `/_not-found` (`global-not-found.tsx` -> `404.html`)
- `/icon.ico`, `/icon.png`, `/robots.txt`, `/sitemap.xml`

As rotas `/projects/[slug]` e `/[lang]/projects/[slug]` usam SSG com `generateStaticParams`.

## Evidência de Testes

Testes unitários atuais:

- `shared/hooks/__tests__/useReducedMotion.test.ts`
- `shared/i18n/__tests__/useTranslation.test.tsx`
- `features/home/components/__tests__/DirectContactForm.test.tsx`

Fluxos E2E atuais:

- troca entre EN, PT e ES;
- atualização do link `mailto` no formulário de contato;
- navegação da home para o case Music Player;
- presença dos sete campos do TL;DR nos quatro cases publicados;
- conexão dos quatro cases com fluxo de arquitetura, trade-offs e próximos passos;
- preview, download localizado e feedback visual do Resume;
- ausência de sobreposição no header mobile e de overflow horizontal em `360px` e `390px` nas 7 rotas públicas;
- `<main>` único, `<h1>` único por rota e valores `.sr-only` nos contadores da seção `Numbers`;
- carregamento direto de `/pt`, `/es`, `/en` com `canonical`, `hreflang` e navegação preservada no idioma ativo.

## Evidência da Sprint 5 — Design Tokens

- Cores, superfícies, bordas, blur, durações e easing compartilhados foram centralizados em `shared/design-system/tokens.ts` e `styles/globals.css`.
- Cards, superfícies, botões, links e campos reutilizam as classes premium do design system.
- Project Cards usam CSS como fonte única das interações de hover, focus e active; o reveal de orientação permanece no container com suporte a movimento reduzido.
- Transições de página usam os mesmos tokens de duração e easing e respeitam `prefers-reduced-motion`.
- Home, Contact, Technical Proof e estados de erro foram revisados visualmente em desktop e mobile sem regressão observada.
- A auditoria dos quatro cases cobre animações GSAP, Framer Motion e CSS, canvas, ponteiros, timers, autoplay e cleanup de timelines.
- `npm run profile:motion` percorreu as quatro rotas em viewport 390 × 844, com motion normal e reduzido, usando o export estático do GitHub Pages.
- Os oito cenários registraram CLS 0 e zero erros de página; em `reduced-motion`, todas as rotas terminaram com zero animações de transform ativas.
- O perfil registrou no máximo uma tarefa longa de 56 ms no Portfolio Nexus; as outras três rotas terminaram sem tarefas longas durante o percurso medido.
- Resultado completo e reproduzível: `motion-profile.json`.

## Release Gate Report — Sprints 6 & 7

### 1. Matrix de Dispositivos Físicos & Navegadores

Validação manual reportada pelo responsável do projeto em 2026-12-08:

| Dispositivo | OS / Versão | Navegador | Status Visual & Touch | Teclado & Acessibilidade |
| :--- | :--- | :--- | :---: | :---: |
| iPhone 11 | iOS 27.2 | Safari Mobile | PASS | PASS |
| Samsung Galaxy M14 | Android 15 / One UI 7 | Chrome 158 | PASS | PASS |

### 2. Validação de Produção & Integrações

- [x] Open Graph/Twitter Cards: previews validados via WhatsApp, LinkedIn Post Inspector e X Card Validator. O card 1200x630 renderizou corretamente, com metadados traduzidos em `/pt`, `/en` e `/es`.
- [x] Contato: e-mail de teste enviado e recebido em produção; confirmação visível e anunciada por `aria-live`.
- [x] Analytics: visualizações de página e conversão de contato conferidas no painel de produção.

Os resultados manuais e integrações desta seção foram reportados pelo responsável; não foram anexadas capturas de telas externas ou do painel.

### 3. Status Final de Desempenho

- **Desktop:** Performance 100 | LCP 0.6 s | Accessibility 100 | Best Practices 100 | SEO 100 — PASS.
- **Mobile (produção):** Performance 91 | LCP 3.3–3.5 s — débito técnico menor aceito para otimização futura pelo responsável. O threshold técnico de LCP < 2.5 s segue não atendido; ver relatórios brutos em `lighthouse.md`.

## Limites

- O baseline inicial do Lighthouse ficou abaixo da meta; a correção de LCP e a medição final da Sprint 1 estão registradas em `lighthouse-sprint1-final.report.json`.
- E2E cobre os fluxos críticos de idioma, contato, Resume, navegação inicial, TL;DR e Technical Proof dos quatro cases, mas ainda não cobre todas as interações internas nem todos os browsers do Release Gate.
- Performance do English Tutor possui medição inicial registrada no roadmap, mas ainda precisa de trace/profiling formal.
- A validação física documentada cobre iPhone 11/Safari e Galaxy M14/Chrome conforme relato do responsável; não generalizar os resultados para todos os aparelhos, navegadores ou estados.
