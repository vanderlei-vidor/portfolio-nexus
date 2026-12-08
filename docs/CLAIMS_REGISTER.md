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
| Gera rotas estáticas para home, contato, processo, sitemap, robots e quatro projects | Verified | `npm run build` com 14 páginas geradas | Pode aparecer como SSG/static export. |
| Publicação preparada para GitHub Pages em subdiretório | Verified | `next.config.ts`, `.github/workflows/ci.yml`, `scripts/serve-static.mjs` e E2E com `/portfolio-aaa` | Pode aparecer como pipeline/deploy estático. |
| Possui i18n em PT, EN e ES | Verified | `messages/pt.json`, `messages/en.json`, `messages/es.json` e seletor de idioma testado por E2E | Pode aparecer como portfolio multilíngue. |
| Respeita `prefers-reduced-motion` em efeitos críticos | Verified | `styles/globals.css`, `PageTransition`, animações do English Tutor e auditoria local | Pode aparecer como motion acessível. |
| English Tutor teve carga inicial adiada nas seções abaixo da dobra | Verified | `ProjectExperience-english-tutor.tsx` e medição registrada no roadmap | Pode aparecer como otimização de performance percebida. |
| Lighthouse Performance >= 95 na home (mobile e desktop) | Target (não atendido no mobile; débito menor aceito) | Lighthouse 13.5.0 pós-deploy em 2026-12-08: mobile 91 / LCP 3.5 s e 91 / 3.3 s em duas execuções; desktop 100 / LCP 0.6 s. O responsável classificou otimização futura de LCP mobile como débito menor. Detalhes e JSON em `docs/evidence/portfolio-nexus/lighthouse.md` | Não divulgar como resultado atual. O aceite do débito não converte o target mobile em resultado atingido; limitar claims à rota, data e perfil medidos. |

## Music Player

| Claim | Estado | Evidência atual | Uso público recomendado |
|---|---|---|---|
| Projeto descrito como player local-first | Designed | Conteúdo do case e README fornecido como base | Pode aparecer como orientação arquitetural. |
| Foco em alta fidelidade e controle do pipeline de áudio | Designed | Conteúdo do case e roadmap | Usar linguagem de arquitetura/foco, não garantia absoluta. |
| Reprodução gapless | Designed | Roadmap indica dependência do pipeline/plataforma | Publicar como suporte preparado ou capacidade condicionada. |
| Integração com DAC/dispositivos externos | Target | Roadmap e `docs/evidence/music-player/performance.md` pedem verificação específica | Não publicar como garantia sem evidência de teste. |
| Bit-perfect garantido | Target | `docs/evidence/music-player/claims.md` mantém como evidência pendente | Não publicar como resultado. |
| Cold start ou FPS específicos | Target | `docs/evidence/music-player/performance.md` define a evidência pendente | Não publicar números. |

## SaaS Data Control

| Claim | Estado | Evidência atual | Uso público recomendado |
|---|---|---|---|
| Stack Java, Spring Boot, PostgreSQL, Vite, SASS, Docker e Testcontainers | Designed | README fornecido como base e roadmap | Pode aparecer como stack se refletir o repositório do projeto. |
| Isolamento de dados por usuário/tenant no backend | Designed / Target | `docs/evidence/saas-data-control/data-isolation.md` define estratégia e testes pendentes | Pode aparecer como decisão arquitetural, não como prova completa. |
| Mitigação de IDOR por autorização contextual | Target | `docs/evidence/saas-data-control/security-tests.md` exige testes negativos | Usar como mitigação projetada até haver teste negativo anexado. |
| Refresh token rotation e expurgo de tokens expirados | Designed / Target | `docs/evidence/saas-data-control/security-tests.md` e `ci-evidence.md` pedem confirmação | Pode aparecer como mecanismo desenhado se confirmado no repositório do projeto. |
| 104 testes automatizados | Target | `docs/evidence/saas-data-control/ci-evidence.md` mantém relatório pendente | Não publicar número sem prova. |
| 100% de cobertura dos serviços críticos | Target | `docs/evidence/saas-data-control/ci-evidence.md` exige relatório de cobertura | Não publicar. |

## English Tutor

| Claim | Estado | Evidência atual | Uso público recomendado |
|---|---|---|---|
| Arquitetura separa decisão pedagógica da geração textual | Designed | Conteúdo do case e roadmap | Pode aparecer como decisão de engenharia. |
| Teacher Brain determinístico guia regras/progressão antes do LLM | Designed / Target | `docs/evidence/english-tutor/teacher-brain-tests.md` define testes pendentes | Pode aparecer como arquitetura, não como prova validada. |
| Uso local de LLM quando configurado dessa forma | Designed / Conditional | `docs/evidence/english-tutor/privacy-model.md` exige confirmação do runtime | Usar linguagem condicional. |
| Reduz dependência do LLM para decisões pedagógicas | Designed | Arquitetura descrita no roadmap | Pode aparecer como mitigação arquitetural. |
| Zero alucinações gramaticais | Target | `docs/evidence/english-tutor/teacher-brain-tests.md` mantém testes pedagógicos pendentes | Não publicar. |
| Privacidade absoluta | Target | `docs/evidence/english-tutor/privacy-model.md` mantém matriz real de fluxo de dados pendente | Não publicar. |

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