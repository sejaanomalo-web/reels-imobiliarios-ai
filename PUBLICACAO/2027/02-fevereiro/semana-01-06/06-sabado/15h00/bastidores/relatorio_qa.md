# QA — ATIVO-D0206-15 · "A mosca no mictório" (Esteira Editorial Diária · grade 06/02/2027 15h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-02-06/ATIVO-D0206-15_a_mosca_no_mictorio.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território FORA DA BOLHA (fontes na Parte A do roteiro). · PUSH. Modelo: **Pictograma cinematográfico**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- NPR, 19/12/2009, e The Decision Lab, consultados em 27/12/2026: mosca gravada nos mictórios do aeroporto de Schiphol, Amsterdã, ideia do gerente de limpeza Jos van Bedaf; a redução dos respingos é estimativa do próprio aeroporto, sem estudo independente.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0206-15/narration_source.wav`.
- Narração 44.2 s · 164 palavras/min · ASR 0.971 (118/121). Vídeo 46.6 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): Desenhe, as, para.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T01**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.08 LUFS, TP -3.00 dBTP, LRA 3.20; narração -17.28 · trilha -36.09 · efeitos -38.93 LUFS; 23 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 46.57 s (timeline 46.57 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.09 LUFS
OK   True peak ≤ -1 dBTP → -2.97 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 14.79, "duration": 46.57, "video_bitrate_kbps": 2278, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 47.7% de quadros parados, maior trecho parado 1.1 s, movimento médio 1.22.

## Cenas
1. Gancho — Um aeroporto desenhou uma mosca dentro do mictório.
2. Take 01 — a mosquinha no lugar certo.
3. Take 02 — mais seco sem pedir.
4. Virada — quais, de quem, até quando.
5. Take 03 — uma coisa, com nome e hora.
6. Desfecho — cai no chão.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0206-15 --source episodes/ATIVO-D0206-15/narration_source.wav && python3 tools/build_audio.py ATIVO-D0206-15 && bash tools/render_episode.sh ATIVO-D0206-15
```
