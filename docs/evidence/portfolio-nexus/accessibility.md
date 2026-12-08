# Accessibility and Motion Evidence

## Escopo

Este documento registra evidências de acessibilidade e motion já implementadas no Portfolio Nexus.

## Evidências Atuais

### Focus Visible

`styles/globals.css` define foco visível global para elementos interativos:

- `a`
- `button`
- `input`
- `textarea`
- `select`
- `summary`
- elementos com `tabindex`

Isso permite que navegação por teclado tenha sinal visual consistente.

### Selection Contrast

`styles/globals.css` também define contraste explícito para `::selection`.

### Reduced Motion

Evidências no código:

- `styles/globals.css` possui regra global para `prefers-reduced-motion: reduce`.
- `shared/hooks/useReducedMotion.ts` encapsula a preferência do sistema.
- `shared/hooks/__tests__/useReducedMotion.test.ts` cobre os estados principais do hook.
- `shared/effects/PageTransition.tsx` simplifica transição quando reduced motion está ativo.
- Seções críticas do English Tutor verificam `prefers-reduced-motion` antes de executar animações mais fortes.

## Claims Permitidos

- O projeto possui suporte a foco visível global.
- O projeto possui tratamento para `prefers-reduced-motion` em efeitos globais e em pontos críticos revisados.
- Há teste unitário para o hook `useReducedMotion`.

## Revisão Manual em Dispositivos Reais — 2026-12-08

Conforme validação reportada pelo responsável do projeto:

| Dispositivo | OS | Navegador | Visual/Touch | Teclado/Acessibilidade |
|---|---|---|---|---|
| iPhone 11 | iOS 27.2 | Safari Mobile | PASS | PASS |
| Samsung Galaxy M14 | Android 15 / One UI 7 | Chrome 158 | PASS | PASS |

Também passaram a auditoria Axe-core WCAG 2.2 A/AA nas rotas home, contato, processo e case Portfolio Nexus, e a jornada Playwright de teclado no case longo. O relato manual não equivale a uma certificação WCAG nem cobre todos os aparelhos e todas as combinações possíveis de estado.

## Limites

- Lighthouse Accessibility marcou 100 nas medições pós-deploy mobile e desktop; resultados por rota e ressalvas estão em `lighthouse.md`.
- A revisão manual reportada cobre os dispositivos e fluxos da matriz acima; não se afirma auditoria exaustiva de todas as páginas longas e estados interativos.
- Ainda falta revisar todos os efeitos GSAP restantes com a mesma profundidade aplicada ao English Tutor.