# Claims Register

Este registro controla quais afirmações técnicas podem aparecer publicamente no Portfolio Nexus.

Estados permitidos:

- `Verified`: comprovado por teste, build, E2E, benchmark, profiling ou documentação rastreável.
- `Observed`: observado no produto, mas ainda sem medição formal.
- `Designed`: previsto pela arquitetura, mas ainda não validado integralmente.
- `Target`: meta futura, não deve aparecer como resultado alcançado.

## Portfolio Nexus

| Claim | Estado | Evidência atual | Uso público recomendado |
|---|---|---|---|
| Usa Next.js 16, React 19 e TypeScript | Verified | `package.json` | Pode aparecer como stack. |
| Gera rotas estáticas para home, contato, processo, sitemap, robots, ícones e quatro cases (raiz + `/en`, `/pt`, `/es`) | Verified | `npm run build` em 2026-12-30: **35 entradas estáticas** geradas (**32 arquivos HTML** em `out/`, incluindo `_not-found` e `404`), validado tanto na raiz quanto em `/portfolio-aaa` | Pode aparecer como SSG/static export (35 rotas estáticas). |
| Publicação dual-deploy (Vercel canônico em `/` + GitHub Pages em `/portfolio-aaa`) | Verified | `next.config.ts`, `.github/workflows/ci.yml`, `scripts/serve-static.mjs`, `docs/adr/0006-topologia-dual-deploy-vercel-e-github-pages.md` e 22/22 E2E em `/portfolio-aaa` | Pode aparecer como pipeline/deploy estático compatível com subpath. |
| Possui i18n em PT, EN e ES | Verified | `messages/pt.json`, `messages/en.json`, `messages/es.json`, rotas estáticas `/en`, `/pt`, `/es`, paridade validada no Vitest (12/12) e seletor testado por Playwright E2E (22/22) | Pode aparecer como portfolio multilíngue. |
| Respeita `prefers-reduced-motion` em efeitos críticos | Verified | `styles/globals.css`, `shared/hooks/useReducedMotion.ts`, `PageTransition`, animações do English Tutor e auditoria Axe-core (`WCAG 2.2 AA`) | Pode aparecer como motion acessível. |
| English Tutor teve carga inicial adiada nas seções abaixo da dobra | Verified | `ProjectExperience-english-tutor.tsx` e medição registrada no roadmap | Pode aparecer como otimização de performance percebida. |
| `output: "export"` sem dependências 3D não utilizadas | Verified | `three`, `@react-three/fiber` e `@react-three/drei` removidos em 2026-12-30; `public/` reduzido para 1,62 MiB (32 arquivos) após remoção de 4 vídeos não referenciados (~90,05 MiB) e SVGs starter | Pode aparecer como higiene de bundle/artefato estático. |
| Lighthouse Performance >= 95 na home (mobile e desktop) | Observed (aguardando arquivo JSON 3× CLI pós-`8b8ea57` para `Verified`) | Desktop pós-deploy (2026-12-08, JSON): `100 / LCP 0.6 s`. Mobile pós-`8b8ea57` (2026-12-30, Lighthouse 13.6.0 DevTools compartilhado pelo responsável): `100 / LCP 1.1 s / FCP 1.1 s / TBT 80 ms / CLS 0 / SI 1.1 s`. Detalhes em `docs/evidence/portfolio-nexus/lighthouse.md` | Limitar claims à rota, data e perfil medidos; promover para `Verified` após arquivar os JSONs 3× CLI mobile + 1× desktop. |

## Music Player (OHÙN)

| Claim | Estado | Evidência atual | Uso público recomendado |
|---|---|---|---|
| Player Flutter/Dart local-first com identidade OHÙN (`Phase 3C.5`), `just_audio` / `audio_service` / `audio_session`, SQLite (`sqflite`), `Provider`, `home_widget`, `shelf`/`mime` | Observed (reportado via README do OHÙN em 2026-12-30) | README fornecido pelo responsável; artefato externo/CI ainda não linkado neste repositório | Pode aparecer como stack e arquitetura implementada (atribuindo ao checkpoint do README até anexar link de CI/repo). |
| Fases `2.5.0 RC`, `3A/3B` (Playback Utilities), `3.1` (Listening History, v30), `3.2` (recomendações determinísticas), `3.3` (letras offline `.lrc/.txt`, v31) e `3.4` (Enriched Metadata, v32) fechadas | Observed (reportado via README do OHÙN em 2026-12-30) | README indica suíte de 1.590 testes Flutter, `flutter analyze` limpo, gate de 1.000 faixas, builds release Android/Web/Windows e matrizes físicas Samsung/ASUS A–G | Publicar com atribuição clara ao README/checkpoint; promover para `Verified` quando logs/links de CI forem anexados. |
| Fronteira única `AppAudioHandler` para playback e sessões certificadas; limites `PASS_WITH_LIMITATION` em True-Peak Limiter e Analyzer | Observed (reportado via README do OHÙN) | README fornecido pelo responsável | Usar com linguagem precisa mantendo limites DSP explícitos. |
| 140 perfis AutoEQ OPRA empacotados (`3.5A–C`) aguardando integração runtime (`3.5D`) | Observed / Designed | README fornecido pelo responsável | Publicar como subconjunto empacotado, ainda não ativo em runtime. |
| Letras remotas (Musixmatch/LyricFind) e builds nativos iOS/macOS/Linux | Target / Desabilitado (licença pendente / host-gated) | README confirma provedores remotos desabilitados (`3.3D1`) e builds nativos Apple/Linux host-gated | Não publicar como ativo. |
| Bit-perfect garantido, integração DAC universal ou números de cold start / FPS | Target | `docs/evidence/music-player/performance.md` e `claims.md` | Não publicar garantias nem números de benchmark sem artefato. |

## SaaS Data Control (Task Manager Pro)

| Claim | Estado | Evidência atual | Uso público recomendado |
|---|---|---|---|
| Stack Java 17, Spring Boot 3.4, PostgreSQL 15, Spring Security (`jjwt` 0.12), MapStruct, Thymeleaf 3, Vite 5, SASS 7-1 (25 arquivos / 11 módulos ES6), OpenPDF, Apache POI, Docker e Testcontainers | Observed (repo público `vanderlei-vidor/task-manager-pro` / README em 2026-12-31) | README fornecido pelo responsável e link do repositório | Pode aparecer como stack e arquitetura documentada. |
| Isolamento por usuário (`findByIdAndUsuarioId()`), JWT HS256 (15m) + refresh token rotation (7d) com limpeza diária às 3h | Observed (README-reported) | README fornecido; artefatos de CI/testes negativos ainda pendentes de link | Publicar como mecanismo implementado no README; evitar "IDOR eliminado" ou "zero data leaks". |
| 104 testes automatizados (`19` RefreshToken + `37` JwtUtil + `32` Task + `16` AuthController com Testcontainers) e cobertura alta em serviços críticos | Observed / Conditional (README-reported; reconciliar soma `88+17` vs `104` e `100%` vs `98% lines / 96% branches` no README original) | Tabela do README; links JaCoCo/GitHub Actions pendentes | Usar linguagem moderada ("reportado no README") e não afirmar "100% de cobertura global". |
| Proteção brute-force (README cita `15min` e `30min` em seções distintas) e rate limiting | Observed / Conditional | README fornecido | Não citar tempo fixo de lockout até reconciliar no repositório de origem. |

## English Tutor (AI Polyglot Tutor)

| Claim | Estado | Evidência atual | Uso público recomendado |
|---|---|---|---|
| Arquitetura Flutter + FastAPI + PostgreSQL/SQLAlchemy + `POST /chat` com `GrammarEngine`, `PedagogicalAnalysis`, `TeacherEngine`/`TeacherBrain`, `LM Studio` configurável, `TeacherOutputPolicy` e `Sanitizer` | Observed (arquitetura de backend de 2026-11-15) | README fornecido pelo responsável (`routes/chat.py`, `chat_schemas.py`); artefatos de CI/pytest pendentes | Pode aparecer como arquitetura observada e decisão de engenharia. |
| Roteamento configurado para 5 idiomas (EN, ES, FR, DE, IT) com cobertura de regras variável | Observed | README fornecido pelo responsável | Publicar deixando claro que a cobertura varia por idioma. |
| `TeacherBrain` como único decisor pedagógico (`TeacherEngine` apenas coordena) | Observed | README fornecido pelo responsável | Pode aparecer como fronteira de responsabilidade. |
| Execução local do LLM (`LM_STUDIO_URL`) e STT | Conditional / Target | `docs/evidence/english-tutor/privacy-model.md` e README | Sempre condicionar à configuração de implantação; nunca afirmar que "dados nunca saem do dispositivo". |
| `SpeechEngine` com diagnóstico acústico independente | Target (pendente no roadmap) | README explícito | Não publicar como medição acústica real; indicar como opcional/pendente. |
| Zero alucinações gramaticais ou privacidade absoluta | Target | README e `docs/evidence/english-tutor/claims.md` | Não publicar. |

## Regras de Redação Pública

Preferir:

- arquitetura projetada para;
- validado por;
- mitigação de;
- reduz dependência de;
- preparado para;
- observado em build local;
- medido em cenário controlado.

Evitar:

- zero bugs;
- zero alucinações;
- 100% seguro;
- privacidade absoluta;
- performance garantida;
- números sem fonte;
- claims de hardware sem teste correspondente.