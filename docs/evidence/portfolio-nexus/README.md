# Portfolio Nexus Evidence

Este diretório reúne as evidências técnicas de arquitetura, testes, performance e decisões de engenharia do próprio **Portfolio Nexus**.

A intenção é manter cada afirmação pública estritamente ligada a artefatos verificáveis: código-fonte, suíte de testes, relatórios do Lighthouse, medições reais de navegador e decisões de design.

---

## Índice de Evidências

| Área | Arquivo | Estado | Descrição |
| :--- | :--- | :--- | :--- |
| **Arquitetura** | [`architecture.md`](./architecture.md) | **Verified** | Arquitetura SSG Next.js 16, isolamento de metadados, pipeline de renderização e acessibilidade. |
| **Trade-offs** | [`trade-offs.md`](./trade-offs.md) | **Verified** | Decisões técnicas conscientes: SSG vs SSR, Lenis/Motion vs Nativo, Mailto vs Backend. |
| **Testes** | [`tests.md`](./tests.md) | **Verified** | Matriz de testes: 12 testes unitários (Vitest) e 22 testes E2E (Playwright) no gate atual. |
| **Performance** | [`lighthouse.md`](./lighthouse.md) | **Partial** | Lighthouse pós-deploy: desktop aprovado; LCP mobile 3.3–3.5 s permanece como débito menor. O claim histórico de 1.20 s não é sustentado pelo JSON bruto da Sprint 1. |
| **Claims Aprovados** | [`claims.md`](./claims.md) | **Active** | Matriz de afirmações técnicas públicas classificadas por estado (Verified, Observed, Designed, Target). |
| **Static Export** | [`static-export.md`](./static-export.md) | **Verified** | Configuração de build para GitHub Pages / Vercel com caminhos relativos seguros. |
| **Acessibilidade** | [`accessibility.md`](./accessibility.md) | **Verified** | Auditoria Axe-core, jornada automatizada de teclado e revisão manual PASS reportada em iOS/Safari e Android/Chrome. |

---

## Resumo dos Claims Verificados

- [x] Construído com **Next.js 16.2**, **React 19** e **TypeScript**.
- [x] Estudo de casos desacoplados por camada de metadados leves (`projects-meta.ts`).
- [x] 35 páginas estáticas geradas via SSG puro (`generateStaticParams` para `/[lang]` e `/projects/[slug]`).
- [x] Paridade multilíngue completa com suporte a **EN**, **PT** e **ES**.
- [x] Resultado desktop Lighthouse em produção: Performance 100, LCP 0.6 s, Accessibility/Best Practices/SEO 100.
- [x] Suíte de testes automatizada com 100% de aprovação (Vitest + Playwright).

## Débito de Performance Registrado

- Mobile em produção mediu Performance 91 e LCP 3.3–3.5 s em duas execuções. O responsável aceitou a otimização futura de mídia/LCP como débito técnico menor; o target não foi atingido e não deve ser apresentado como claim verificado.