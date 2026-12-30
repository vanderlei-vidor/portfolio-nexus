# Music Player Claims (OHÙN)

Este arquivo registra os claims públicos permitidos para o case **OHÙN · Music Player Premium**, atualizado em **2026-12-30** com base no README oficial fornecido pelo responsável.

> **Nota de rigor:** afirmações vindas do README de outro repositório permanecem como **`Observed` (README-reported)** neste repositório até que links verificáveis (CI, commits ou artefatos de release) sejam anexados.

| Claim | Estado | Evidência atual | Uso público |
|---|---|---|---|
| Identidade cross-platform **OHÙN** (`Phase 3C.5`) em Flutter/Dart local-first | Observed | README fornecido em 2026-12-30 | Pode aparecer como identidade e arquitetura do produto. |
| Stack: `just_audio`, `audio_service`, `audio_session`, `sqflite` (schema v32), `Provider`, `home_widget`, `shelf`/`mime` | Observed | README fornecido em 2026-12-30 | Pode aparecer como stack do projeto. |
| Fronteira única `AppAudioHandler` para playback em produção e histórico certificado (`v30`) | Observed | README fornecido em 2026-12-30 | Pode aparecer como decisão central de arquitetura. |
| Fases `2.5.0 RC`, `3B` (Playback Utilities), `3.1` (Listening History), `3.2` (recomendações determinísticas), `3.3` (letras offline `.lrc/.txt`, v31) e `3.4` (Enriched Metadata, v32) fechadas | Observed | README reporta 1.590 testes Flutter, `flutter analyze` limpo, gate de 1.000 faixas, builds release Android/Web/Windows e matrizes físicas Samsung/ASUS A–G | Publicar explicitamente como reportado via README; promover para `Verified` ao anexar links externos de CI/release. |
| DSP Core (`True-Peak Limiter` e `Analyzer`) com limites `PASS_WITH_LIMITATION` | Observed | README fornecido em 2026-12-30 | Publicar preservando os limites documentados. |
| 140 perfis AutoEQ OPRA empacotados (`3.5A–C`); integração runtime `3.5D` pendente | Observed / Designed | README fornecido em 2026-12-30 | Publicar como empacotado, ainda fora do runtime final. |
| Letras remotas (`3.3D1` / BYOK) | Target / Desabilitado | README mantém provedores remotos desabilitados aguardando termos escritos | Explicitar que está desabilitado. |
| Builds nativos iOS/macOS/Linux | Target / Host-gated | README indica gate de ambiente host | Explicitar como host-gated. |
| Smart DJ (`3.6`), personal analytics (`3.7`) e lançamento comercial Android (`Phase 4`) | Target | README lista como próximas entregas | Publicar apenas como próximos passos. |
| Bit-perfect garantido, DAC universal ou métricas de cold start/FPS | Target | Sem artefato de benchmark anexado | Não publicar garantias nem números. |
