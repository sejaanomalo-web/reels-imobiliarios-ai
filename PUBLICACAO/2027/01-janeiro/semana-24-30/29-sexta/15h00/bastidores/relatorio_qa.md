# QA — ATIVO-D0129-15 · "A parada do mergulhador" (Esteira Editorial Diária · grade 29/01/2027 15h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-29/ATIVO-D0129-15_a_parada_do_mergulhador.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território FORA DA BOLHA (fontes na Parte A do roteiro). · PUSH. Modelo: **Pictograma cinematográfico**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Suunto, Scuba.com e Garmin (parada de segurança: cerca de 5 metros por 3 minutos, precaução em mergulho recreativo), consultados em 27/12/2026. É recomendação de prática, não aula de mergulho.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0129-15/narration_source.wav`.
- Narração 52.7 s · 153 palavras/min · ASR 0.989 (133/134). Vídeo 55.0 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T01**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.12 LUFS, TP -2.98 dBTP, LRA 3.80; narração -17.63 · trilha -36.42 · efeitos -38.66 LUFS; 19 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 55.04 s (timeline 55.03 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.14 LUFS
OK   True peak ≤ -1 dBTP → -2.93 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 18.62, "duration": 55.04, "video_bitrate_kbps": 2444, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 49.9% de quadros parados, maior trecho parado 1.0 s, movimento médio 1.13.

## Cenas
1. Gancho — O mergulhador está quase na superfície. E para. Três minutos, parado na água. Por quê?
2. Take 01 — o nitrogênio vira bolha.
3. Take 02 — a parada a cinco metros.
4. Virada — o cliente que correu e sumiu.
5. Take 03 — três minutos, três perguntas.
6. Desfecho — chega inteiro.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0129-15 --source episodes/ATIVO-D0129-15/narration_source.wav && python3 tools/build_audio.py ATIVO-D0129-15 && bash tools/render_episode.sh ATIVO-D0129-15
```
