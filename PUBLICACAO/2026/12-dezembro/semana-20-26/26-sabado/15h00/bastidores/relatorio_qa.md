# QA — ATIVO-D1226-15 · "Vinte segundos adiantado" (Esteira Editorial Diária · grade 26/12/2026 15h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-26/ATIVO-D1226-15_vinte_segundos_adiantado.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território FORA DA BOLHA (Tsukuba Express, 14/11/2017, desculpas por 20 s) · PULL. Modelo: **Planta técnica**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- NPR (16/11/2017), TIME, Irish Times, Washington Times: trem da Tsukuba Express saiu de Minami-Nagareyama às 9h44min20s em vez de 9h44min40s em 14/11/2017; a empresa pediu desculpas no site; nenhuma reclamação; o próximo trem passava em cerca de 4 minutos. Sem logotipo da empresa na tela.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D1226-15/narration_source.wav`.
- Narração 44.7 s · 157 palavras/min · ASR 0.948 (110/117). Vídeo 47.1 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): dez, dezessete, dois, mil, quatro, vinte.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T01**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -14.98 LUFS, TP -2.91 dBTP, LRA 2.10; narração -19.15 · trilha -37.17 · efeitos -40.52 LUFS; 26 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 47.08 s (timeline 47.07 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.00 LUFS
OK   True peak ≤ -1 dBTP → -2.72 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 25.38, "duration": 47.08, "video_bitrate_kbps": 4051, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folha revisada; sem ajustes.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 12.6% de quadros parados, maior trecho parado 1.6 s, movimento médio 2.02.

## Cenas
1. Gancho — DESCULPAS POR 20 SEGUNDOS: relógio 9:44:40 → 9:44:20, cota −20 s, trem.
2. NINGUÉM RECLAMOU: contadores 0 · 0 · ~4 MIN.
3. AVISOU PRIMEIRO: pedido publicado, linhas para o mundo.
4. Mergulho no relógio → AGENDA: AVISE ANTES DO HORÁRIO (14:40 aviso × depois, não).
5. CORRIJA E CONTE: anúncio corrigido, aviso a quem já recebeu.
6. UMA MENSAGEM ANTES + fecho SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1226-15 --source episodes/ATIVO-D1226-15/narration_source.wav && python3 tools/build_audio.py ATIVO-D1226-15 && bash tools/render_episode.sh ATIVO-D1226-15
```
