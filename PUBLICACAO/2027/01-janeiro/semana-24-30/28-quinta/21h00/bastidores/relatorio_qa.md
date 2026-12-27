# QA — ATIVO-D0128-21 · "A conversa com o cliente está sumindo" (Esteira Editorial Diária · grade 28/01/2027 21h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-28/ATIVO-D0128-21_a_conversa_esta_sumindo.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território IDEIA QUE MUDA O JOGO. · PUSH. Modelo: **Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Central de Ajuda e blog do WhatsApp (mensagens temporárias de 24 horas, 7 dias e 90 dias; valem para as mensagens novas; aviso aparece na conversa), consultados em 27/12/2026. Sem dado estatístico.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0128-21/narration_source.wav`.
- Narração 46.0 s · 168 palavras/min · ASR 0.981 (126/129). Vídeo 48.3 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): mail.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T02**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.22 LUFS, TP -2.99 dBTP, LRA 2.60; narração -18.87 · trilha -38.34 · efeitos -39.89 LUFS; 21 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 48.28 s (timeline 48.27 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.23 LUFS
OK   True peak ≤ -1 dBTP → -2.91 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 23.78, "duration": 48.28, "video_bitrate_kbps": 3678, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_044.png: luminância média 47 (≤ 45) / rodapé 4 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 11.0% de quadros parados, maior trecho parado 0.7 s, movimento médio 6.1.

## Cenas
1. Gancho — Abra a conversa com o seu cliente mais importante. A proposta de três meses atrás ainda está lá?
2. Take 01 — 1, 7 ou 90 dias.
3. Take 02 — o cliente também liga.
4. Virada — o que some.
5. Take 03 — conferir, desligar, resumo e pasta.
6. Desfecho — não protege ninguém.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0128-21 --source episodes/ATIVO-D0128-21/narration_source.wav && python3 tools/build_audio.py ATIVO-D0128-21 && bash tools/render_episode.sh ATIVO-D0128-21
```
