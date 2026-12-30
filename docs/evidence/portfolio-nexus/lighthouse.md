# Lighthouse Evidence — Portfolio Nexus

> **Status:** Sprint 7 in progress — post-`8b8ea57` mobile DevTools run reached 100/100/100/100 (LCP 1.1 s); 3× CLI JSON archive pending for formal gate closure
> **Escopo:** Métricas de Lighthouse, diagnóstico LCP e auditoria de produção
> **Última Execução:** 2026-12-30

---

## 1. Resumo Executivo

O relatório bruto arquivado da Sprint 1 registra Lighthouse mobile em servidor local, com Performance 74 e LCP 8.452 s. Isso diverge do resumo histórico que citava LCP de 1.20 s; esse valor não deve ser tratado como verificado sem o artefato correspondente. A medição atual da URL pública está registrada separadamente abaixo.

---

## 2. Relatório bruto da Sprint 1

| Métrica | Baseline histórico | Relatório bruto Sprint 1 (2026-09-25) |
| :--- | :--- | :--- | :--- |
| **Performance** | 75 | **74** |
| **LCP** | 8.6 s simulado / 4.7 s observado | **8.452 s** |
| **FCP** | 1.5 s | **1.526 s** |
| **Speed Index** | 4.0 s | **3.510 s** |
| **CLS** | 0.008 | **0.000** |
| **TBT** | 50 ms | **77 ms** |
| **Accessibility** | 96 | **100** |
| **SEO** | 100 | **100** |
| **Best Practices** | 96 | **96** |

O relatório final foi capturado em `http://127.0.0.1:3022/` com Moto G Power emulado, throttling mobile e CPU 4x. O resultado de 1.20 s citado em versões anteriores não corresponde às métricas desse JSON.

---

## 3. Artefatos de Evidência

Os relatórios brutos completos em JSON gerados pelo Lighthouse estão preservados neste diretório:
* `docs/evidence/portfolio-nexus/lighthouse-sprint1-final.report.json` — Medição final consolidada da Sprint 1.
* `docs/evidence/portfolio-nexus/lighthouse-home.report.json` — Baseline histórico original.
* `docs/evidence/portfolio-nexus/lighthouse-devtools.report.json` — Diagnóstico de CPU throttling via DevTools.
* `docs/evidence/portfolio-nexus/lighthouse-release-local-mobile.report.json` — Build local, perfil mobile, Sprint 7.
* `docs/evidence/portfolio-nexus/lighthouse-release-local-desktop.report.json` — Build local, perfil desktop, Sprint 7.
* `docs/evidence/portfolio-nexus/lighthouse-release-production-mobile.report.json` — Reexecução da URL pública antes das correções SEO atuais.
* `docs/evidence/portfolio-nexus/lighthouse-release-production-postdeploy-mobile.report.json` — URL pública após deploy, mobile, primeira medição.
* `docs/evidence/portfolio-nexus/lighthouse-release-production-postdeploy-mobile-rerun.report.json` — URL pública após deploy, mobile, repetição.
* `docs/evidence/portfolio-nexus/lighthouse-release-production-postdeploy-desktop.report.json` — URL pública após deploy, desktop.

---

## 4. Diagnóstico Técnico Consolidado

1. **LCP Element Mapeado:** O elemento final é o parágrafo `<p class="text-sm...">` do subtítulo do Hero ("I turn real-world problems into well-structured digital products...").
2. **Eliminação de Hydration Mismatch:** O HTML estático gerado em inglês agora é hidratado em inglês de forma 100% determinística. Nenhuma substituição de texto assíncrona pós-hidratação anula o primeiro paint.
3. **Cadeia Crítica de Imagens:** Redução de peso dos 4 cards de ~340KB para ~68KB total, impedindo contenção de banda no carregamento inicial.

---

## 5. Medição na URL de produção — 2026-12-08

Medição Lighthouse 13.5.0 fornecida pelo responsável do projeto para `https://portfolio-nexus-six.vercel.app/`, a URL pública/canônica configurada para o site. Escopo: carregamento inicial da home; os resultados não representam todas as rotas.

| Perfil | Performance | Accessibility | Best Practices | SEO | Agentic Browsing | FCP | LCP | TBT | CLS | Speed Index |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Mobile (Moto G Power emulado, Slow 4G) | **99** | **100** | **100** | **100** | **2/2** | 0.9 s | 2.0 s | 80 ms | 0 | 0.9 s |
| Desktop emulado (custom throttling) | **100** | **100** | **100** | **100** | **2/2** | 0.3 s | 0.4 s | 0 ms | 0 | 0.3 s |

- Navegador: Chromium 158.0.0.0; Lighthouse 13.5.0.
- Capturas informadas: 2026-12-08, aproximadamente 07:01–07:02 GMT-3.
- O LCP mobile observado (2.0 s) está abaixo do limiar de 2.5 s; CLS foi zero nos dois perfis.
- O Lighthouse encontrou oportunidades não bloqueantes nesta medição: otimização de imagens (economia estimada de ~119 KiB mobile / ~125 KiB desktop), JavaScript não utilizado (~75 KiB), CSS bloqueante (~60 ms) e reflow forçado (~35–50 ms).
- Os scores automáticos não substituem a revisão manual: Lighthouse listou 10 verificações de acessibilidade e uma validação manual de structured data.
- O conteúdo desta seção foi transcrito do resultado compartilhado; o JSON/HTML bruto desta execução não foi fornecido nem arquivado.

Esta execução comprova os scores apenas para a home e os perfis descritos. Não equivale a uma medição local do build de produção, não cobre outras rotas e não certifica uso em dispositivos físicos.

## 6. Sprint 7 — execução local e rechecagem da URL pública

Lighthouse CLI 13.5.0 foi executado contra o build estático local servido por `scripts/serve-static.mjs`, e também contra a URL pública. A execução pública desta seção ocorreu antes das correções SEO; a medição posterior ao deploy está na seção 7.

| Origem / perfil | Performance | Accessibility | Best Practices | SEO | FCP | LCP | TBT | CLS | Speed Index |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Build local — mobile | 75 | 100 | 96 | 100 | 1.659 s | 8.339 s | 47 ms | 0 | 1.659 s |
| Build local — desktop | 95 | 100 | 96 | 100 | 0.407 s | 1.491 s | 0 ms | 0 | 0.407 s |
| URL pública — mobile, reexecução independente | 99 | 100 | 100 | 100 | 0.939 s | 1.689 s | 121 ms | 0 | 0.939 s |

- Os relatórios locais registram 404 para endpoints `/_vercel/*` e prefetches RSC `.txt`: o servidor Node local não implementa esses endpoints, compressão ou cache da hospedagem Vercel. Relatórios locais anteriores no mesmo servidor registraram LCP mobile entre 8.452 s e 8.603 s, então essa diferença não surgiu das correções SEO desta sprint.
- O Lighthouse da URL pública não registrou erros no console e confirmou LCP abaixo de 2.5 s para a versão publicada antes das correções; isso não se reproduziu nas medições pós-deploy da seção 7.
- O LCP mobile do servidor local não passa o limite de 2.5 s; não deve ser ocultado nem comparado diretamente ao resultado Vercel. A medição local está arquivada, mas a aceitação de performance requer novo teste da versão implantada e esclarecimento dessa diferença de ambiente.
- Essa reexecução pública não valida as mudanças locais da época: o Open Graph, `robots.txt` e `sitemap.xml` foram publicados depois e estão registrados na seção 7.

## 7. Validação pós-deploy — 2026-12-08

Lighthouse CLI 13.5.0 executado duas vezes no perfil mobile e uma vez no desktop contra `https://portfolio-nexus-six.vercel.app/`, após o commit `0c7283b` ser publicado. Os JSONs completos estão listados na seção 3.

| Perfil / execução | Performance | Accessibility | Best Practices | SEO | FCP | LCP | TBT | CLS | Speed Index |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Mobile — 1 | 91 | 100 | 100 | 100 | 1.1 s | 3.5 s | 110 ms | 0 | 1.9 s |
| Mobile — 2 | 91 | 100 | 100 | 100 | 0.9 s | 3.3 s | 130 ms | 0 | 1.2 s |
| Desktop | 100 | 100 | 100 | 100 | 0.3 s | 0.6 s | 0 ms | 0 | 0.4 s |

- Nenhum erro de console foi registrado nos três relatórios. As medições mobile não atingem o limite de LCP de 2.5 s; o gate de performance permanece aberto apesar do desktop aprovado.
- O candidato a LCP em mobile é o subtítulo do Hero (`p.text-sm`). Ainda não há causa raiz confirmada para a diferença frente à medição pré-deploy de 1.689 s; não atribuir a regressão às mudanças de SEO sem evidência causal.
- Após o deploy, `robots.txt` e sitemap respondem HTTP 200 e usam `https://portfolio-nexus-six.vercel.app`; canonical e imagem social respondem no domínio. Os previews reais nas plataformas sociais foram validados conforme `docs/evidence/portfolio-nexus/validation.md`.
- A medição Lighthouse cobre apenas a home em ambiente controlado; os testes físicos, o recebimento do e-mail e a coleta de Analytics estão registrados separadamente em `docs/evidence/portfolio-nexus/validation.md`.

## 8. Revalidação pós-cirurgias LCP (`8b8ea57`) — 2026-12-30

Após o diagnóstico causal de `elementRenderDelay` (`gsap` / `ScrollTrigger.refresh()` executando no mount global via `SmoothScroll.tsx` e animação de `transform` no elemento LCP mobile em `Hero.tsx`), foram aplicadas as Cirurgias #1 e #2 no commit `8b8ea57`.

Medição Lighthouse 13.6.0 (DevTools, perfil mobile) compartilhada pelo responsável para `https://portfolio-nexus-six.vercel.app/`:

| Perfil | Performance | Accessibility | Best Practices | SEO | FCP | LCP | TBT | CLS | Speed Index | TTI |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Mobile (Lighthouse 13.6.0, DevTools) | **100** | **100** | **100** | **100** | 1.1 s (`1071 ms`) | **1.1 s (`1071 ms`)** | 80 ms (`84 ms`) | **0** | 1.1 s (`1082 ms`) | 2.6 s (`2620 ms`) |

- O `LCP` caiu de `3.3–3.5 s` (2026-12-08) para **`1.1 s`** (igual ao `FCP`, eliminando o atraso de renderização no elemento LCP).
- Esta seção foi transcrita do resultado DevTools compartilhado pelo responsável; para promover o gate a `Verified` com artefato reproduzível no repositório, resta arquivar 3 execuções consecutivas de Lighthouse CLI (JSON) mobile + 1 desktop.
- Proteção contra regressão adicionada via `scripts/check-bundle-budget.mjs` (`npm run check:budget`) no CI (baseline Home gzip: JS `335.7 KiB` / limite `360 KiB`; CSS `16.8 KiB` / limite `24 KiB`).
