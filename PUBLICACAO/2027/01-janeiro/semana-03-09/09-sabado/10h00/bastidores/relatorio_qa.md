# QA — ATIVO-D0109-10 · "Faz quanto tempo que está à venda?" (Esteira Editorial Diária · grade 09/01/2027 10h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-09/ATIVO-D0109-10_faz_quanto_tempo.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território CORRETOR NA VIDA REAL (cena ilustrativa, sem dado estatístico) · PULL. Modelo: **Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Cena ilustrativa de rotina, sem dado estatístico.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0109-10/narration_source.wav`.
- Narração 38.4 s · 183 palavras/min · ASR 1.000 (117/117). Vídeo 40.8 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T05**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -14.95 LUFS, TP -2.98 dBTP, LRA 4.40; narração -19.60 · trilha -38.50 · efeitos -40.47 LUFS; 23 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 40.77 s (timeline 40.77 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -14.97 LUFS
OK   True peak ≤ -1 dBTP → -2.80 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 20.4, "duration": 40.77, "video_bitrate_kbps": 3740, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; etiqueta COMEÇOU ALTO cortada no cartão (virou PREÇO ALTO); ENROLAÇÃO colada na borda; AGOSTO grande demais para a folha.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_036.png: luminância média 47 (≤ 45) / rodapé 4 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 8.8% de quadros parados, maior trecho parado 1.0 s, movimento médio 4.36.

## Cenas
1. Gancho — FAZ QUANTO TEMPO? na placa.
2. A resposta fraca: NÃO MUITO.
3. O mesmo anúncio em agosto, com outro preço.
4. O que o cliente fica pensando.
5. Virada — ENROLAÇÃO pesa mais que TEMPO.
6. Três respostas anotadas para levar à visita.
7. Por que demorou: DOC, PREÇO ALTO, SÓ DOMINGO.
8. Desfecho — a data na mesa, SEM ESCONDER.
9. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0109-10 --source episodes/ATIVO-D0109-10/narration_source.wav && python3 tools/build_audio.py ATIVO-D0109-10 && bash tools/render_episode.sh ATIVO-D0109-10
```
