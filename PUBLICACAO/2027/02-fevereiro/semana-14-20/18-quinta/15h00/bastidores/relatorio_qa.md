# QA — ATIVO-D0218-15 · "O risquinho da letra F" (Esteira Editorial Diária · grade 18/02/2027 15h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-02-18/ATIVO-D0218-15_o_risquinho_da_letra_f.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território FORA DA BOLHA (fontes na Parte A do roteiro). · PUSH. Modelo: **Pictograma cinematográfico**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Artigos de SlashGear e Computer Hope a respeito das marcas em relevo que orientam os indicadores. Volta do cliente: exemplo inventado.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0218-15/narration_source.wav`.
- Narração 47.4 s · 157 palavras/min · ASR 0.976 (121/124). Vídeo 49.7 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): Passe, seu.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T01**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.16 LUFS, TP -2.99 dBTP, LRA 3.70; narração -19.66 · trilha -36.51 · efeitos -38.76 LUFS; 21 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 49.75 s (timeline 49.73 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.18 LUFS
OK   True peak ≤ -1 dBTP → -2.96 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 15.3, "duration": 49.75, "video_bitrate_kbps": 2199, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 49.2% de quadros parados, maior trecho parado 1.2 s, movimento médio 1.46.

## Cenas
1. Gancho — Passe o dedo na letra F do teclado. Tem um risquinho ali. No J também.
2. Take 01 — achar o lugar sem olhar.
3. Take 02 — a mão sai e volta.
4. Virada — o cliente some e tudo recomeça.
5. Take 03 — a linha de onde parou.
6. Desfecho — ele acha o lugar.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0218-15 --source episodes/ATIVO-D0218-15/narration_source.wav && python3 tools/build_audio.py ATIVO-D0218-15 && bash tools/render_episode.sh ATIVO-D0218-15
```
