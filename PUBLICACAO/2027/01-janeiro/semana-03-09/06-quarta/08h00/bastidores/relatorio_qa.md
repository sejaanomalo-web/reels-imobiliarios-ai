# QA — ATIVO-D0106-08 · "A taxa de dezembro" (Esteira Editorial Diária · grade 06/01/2027 08h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-06/ATIVO-D0106-08_a_taxa_de_dezembro.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território AGORA · PUSH. Modelo: **Planta técnica**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Conselho Curador do FGTS, resolução 1.171, publicada em 24 de dezembro de 2026, conforme aRede de 29/12, CNN Brasil e blog da Viewco; nenhuma delas explica o que acontece com crédito aprovado antes, por isso a fala manda perguntar ao banco.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0106-08/narration_source.wav`.
- Narração 47.8 s · 191 palavras/min · ASR 0.990 (151/152). Vídeo 50.2 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): ponha.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T01**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.07 LUFS, TP -3.00 dBTP, LRA 2.80; narração -16.65 · trilha -37.57 · efeitos -40.15 LUFS; 20 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 50.18 s (timeline 50.17 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.09 LUFS
OK   True peak ≤ -1 dBTP → -2.94 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 25.27, "duration": 50.18, "video_bitrate_kbps": 3768, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 14.4% de quadros parados, maior trecho parado 1.6 s, movimento médio 2.14.

## Cenas
1. Gancho — Crédito aprovado em dezembro, contrato para assinar em janeiro. Qual taxa vale?
2. Take 01 — o que mudou e para quais rendas.
3. Take 02 — quanto pesa um ponto.
4. Virada — a conta dele é da regra velha.
5. Take 03 — lista, pergunta por escrito e comparação.
6. Desfecho — aprovado e conferido são coisas diferentes.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0106-08 --source episodes/ATIVO-D0106-08/narration_source.wav && python3 tools/build_audio.py ATIVO-D0106-08 && bash tools/render_episode.sh ATIVO-D0106-08
```
