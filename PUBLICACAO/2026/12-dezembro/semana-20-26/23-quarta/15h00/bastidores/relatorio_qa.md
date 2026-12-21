# QA — ATIVO-D1223-15 · "As quatro perguntas" (Esteira Editorial Diária · grade 23/12/2026 15h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-23/ATIVO-D1223-15_as_quatro_perguntas.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território FORA DA BOLHA (pesquisa da Skill Mestre) · PULL. Modelo: **Pictograma cinematográfico**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- After Action Review: US Army, introduzida em meados dos anos 1970 (treinamentos do National Training Center); guia da NASA (APPEL, 'After Action Review') e Wharton Nano Tools descrevem as quatro perguntas e a revisão de sucessos e falhas. Conferido na web.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D1223-15/narration_source.wav`.
- Narração 38.2 s · 173 palavras/min · ASR 0.991 (109/110). Vídeo 40.5 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): setenta.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T01**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -14.99 LUFS, TP -1.91 dBTP, LRA 3.20; narração -19.86 · trilha -37.09 · efeitos -38.90 LUFS; 23 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 40.53 s (timeline 40.53 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.01 LUFS
OK   True peak ≤ -1 dBTP → -1.53 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 14.23, "duration": 40.53, "video_bitrate_kbps": 2546, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folha revisada: quadro das perguntas descido para não encostar no título; selo DESDE OS ANOS 1970 saiu de trás dos soldados.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 46.5% de quadros parados, maior trecho parado 1.0 s, movimento médio 1.31.

## Cenas
1. Gancho — EXÉRCITO AMERICANO, 4 PERGUNTAS: a tropa e o quadro em branco.
2. As perguntas se escrevem uma a uma (o que era para acontecer, o que aconteceu, por que foi diferente, o que fazer da próxima vez).
3. NÃO SÓ NO ERRO, NO ACERTO TAMBÉM: ✗ e ✓; DESDE OS ANOS 1970.
4. NA CORRETAGEM QUASE NINGUÉM PARA: documentos FECHOU/CAIU passam pela mesa.
5. 4 PERGUNTAS, 5 MINUTOS: o relógio e o quadro DEPOIS DE CADA NEGÓCIO.
6. QUEM ANOTA NÃO PAGA DUAS VEZES: ANOTE A ÚLTIMA RESPOSTA, a 4ª pergunta em verde.
7. Fecho — CtaNoir: campo SISTEMA e logo.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1223-15 --source episodes/ATIVO-D1223-15/narration_source.wav && python3 tools/build_audio.py ATIVO-D1223-15 && bash tools/render_episode.sh ATIVO-D1223-15
```
