# English Tutor Claims (AI Polyglot Tutor)

Este arquivo registra os claims públicos permitidos para o case **AI Polyglot Tutor** (rota `/projects/english-tutor`), atualizado em **2026-12-30** com base no README oficial fornecido pelo responsável (arquitetura observada no backend em **2026-11-15**).

| Claim | Estado | Evidência atual | Uso público |
|---|---|---|---|
| Stack: Flutter/Dart, FastAPI/Python, PostgreSQL/SQLAlchemy, LM Studio (endpoint OpenAI-compatible configurável), Grammar Engine + providers e Flutter TTS / SpeechEngine opcional | Observed | README fornecido em 2026-12-30 | Pode aparecer como arquitetura e stack observada. |
| Pipeline `POST /chat` (`routes/chat.py`, `chat_schemas.py`) com validação JSON, `TeacherOutputPolicy`, `TeacherResponseBuilder/Serializer` e `Sanitizer` | Observed | README fornecido em 2026-12-30 | Pode aparecer como decisão e fluxo técnico. |
| Suporte configurado para 5 idiomas (EN, ES, FR, DE, IT) via `GrammarLanguageRouter` | Observed | README fornecido em 2026-12-30 | Deixar explícito que a cobertura das regras varia por idioma. |
| `TeacherBrain` como único decisor pedagógico (`TeacherEngine` apenas coordena) | Observed | README fornecido em 2026-12-30 | Pode aparecer como fronteira de engenharia. |
| `SpeechEngine` no caminho opcional de áudio | Observed / Target | README explícito | Não tratar como medição acústica independente — diagnóstico acústico real permanece pendente no roadmap. |
| Execução local do LLM e STT | Conditional | Depende de `LM_STUDIO_URL`, provider STT e infra do banco | Nunca afirmar privacidade absoluta ou que "nenhum dado sai do dispositivo". |
| Testes `pytest` / `compileall` em CI | Target (artefatos pendentes) | Comandos documentados no README, sem links de execução anexados aqui | Não publicar contagem de testes sem artefato. |
| Zero alucinações gramaticais | Target | Validação/sanitização não eliminam erros por completo | Não publicar. |
