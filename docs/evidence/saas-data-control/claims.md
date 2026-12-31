# SaaS Data Control Claims (Task Manager Pro)

Este arquivo registra os claims públicos permitidos para o case **Task Manager Pro** (`github.com/vanderlei-vidor/task-manager-pro`), atualizado em **2026-12-31** a partir do README público fornecido pelo responsável.

> **Nota de revisão:** o README original possui duas pequenas inconsistências internas que devem ser reconciliadas no repositório de origem antes de promover estes claims para `Verified`:
> 1. Soma de testes: texto cita `88 unit + 17 integration = 105`, enquanto a tabela detalhada soma `19 + 37 + 32 + 16 = 104`.
> 2. Cobertura / lockout: badge cita `100%`, enquanto o bloco JaCoCo mostra `98% lines / 96% branches` (`AuthController 95%`); lockout de brute-force aparece como `15min` e `30min`.

| Claim | Estado | Evidência atual | Uso público |
|---|---|---|---|
| Stack Java 17, Spring Boot 3.4, PostgreSQL 15, Spring Security (`jjwt` 0.12), MapStruct, Thymeleaf 3, Vite 5, SASS 7-1, OpenPDF, Apache POI, Docker e Testcontainers | Observed | README público fornecido em 2026-12-31 | Pode aparecer como stack e arquitetura. |
| Repositórios com escopo de usuário (`findByIdAndUsuarioId()`), JWT HS256 (15m) + refresh rotation (7d) + limpeza agendada às 3h | Observed | README público | Publicar como arquitetura/implementação; evitar "IDOR eliminado" ou "zero data leaks". |
| 4 suítes de teste (`19 + 37 + 32 + 16 = 104` reportados) usando JUnit 5, Mockito e Testcontainers PostgreSQL 15 | Observed | Tabela do README (artefatos CI/JaCoCo pendentes) | Atribuir explicitamente ao README. |
| Cobertura de 100% global / segurança garantida | Target / Não usar | Diverge do bloco JaCoCo (`98% lines / 96% branches`) | Não publicar como claim global. |
| Funcionalidades `v1.1` (WebSocket, comentários, anexos, ações em lote) | Target | README lista como *In Progress* | Publicar apenas como próximos passos. |
