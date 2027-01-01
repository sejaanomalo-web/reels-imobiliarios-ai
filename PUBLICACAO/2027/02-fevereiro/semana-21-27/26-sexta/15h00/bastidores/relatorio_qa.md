# QA — ATIVO-D0226-15 · "O furo na tampa da caneta" (Esteira Editorial Diária · grade 26/02/2027 15h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-02-26/ATIVO-D0226-15_o_furo_na_tampa_da_caneta.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território FORA DA BOLHA (fontes na Parte A do roteiro). · PUSH. Modelo: **Pictograma cinematográfico**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- ISO 11540, norma internacional para tampas de caneta; ficha técnica da caneta Cristal citada por Make Tech Easier e Snopes, para o motivo do furo e a norma britânica de 1990.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0226-15/narration_source.wav`.
- Narração 45.9 s · 191 palavras/min · ASR 0.997 (146/146). Vídeo 48.2 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T01**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.02 LUFS, TP -2.99 dBTP, LRA 3.60; narração -16.91 · trilha -37.02 · efeitos -38.76 LUFS; 21 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 48.23 s (timeline 48.23 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.04 LUFS
OK   True peak ≤ -1 dBTP → -2.96 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 15.39, "duration": 48.23, "video_bitrate_kbps": 2291, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 48.2% de quadros parados, maior trecho parado 1.2 s, movimento médio 1.29.

## Cenas
1. Gancho — Por que a tampa da caneta tem um furo? Não é por causa da tinta.
2. Take 01 — o furo deixa passar ar.
3. Take 02 — existe uma norma.
4. Virada — um metro de altura.
5. Take 03 — agachar e olhar cinco pontos.
6. Desfecho — ver de baixo.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0226-15 --source episodes/ATIVO-D0226-15/narration_source.wav && python3 tools/build_audio.py ATIVO-D0226-15 && bash tools/render_episode.sh ATIVO-D0226-15
```
