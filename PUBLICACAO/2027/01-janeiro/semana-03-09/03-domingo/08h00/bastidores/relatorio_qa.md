# QA — ATIVO-D0103-08 · "A declaração do nada" (Esteira Editorial Diária · grade 03/01/2027 08h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-03/ATIVO-D0103-08_a_declaracao_do_nada.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território AGORA (fontes na Parte A do roteiro). · PUSH. Modelo: **Pictograma cinematográfico**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Norma 1.336, de 2014, do conselho federal da profissão, artigo 12 (ano sem operação suspeita: declarar até 31 de janeiro do ano seguinte) e artigo 15 (sanções), texto no LegisWeb. Conselho de Goiás, orientação de 2026: vale para pessoa física e jurídica, com ou sem negócio fechado; ausência pode gerar multa. Conselho da Paraíba: janela do dia 1º ao dia 31. dataFato: abertura da janela pela regra permanente; sem comunicado próprio de 2027 localizado, por isso a legenda manda conferir as instruções do ano.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0103-08/narration_source.wav`.
- Narração 41.5 s · 186 palavras/min · ASR 0.973 (125/129). Vídeo 43.8 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): Cofeci, os, pasta.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T03**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.02 LUFS, TP -2.94 dBTP, LRA 2.80; narração -17.79 · trilha -37.13 · efeitos -38.65 LUFS; 19 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 43.84 s (timeline 43.83 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.04 LUFS
OK   True peak ≤ -1 dBTP → -2.86 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 14.49, "duration": 43.84, "video_bitrate_kbps": 2381, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 39.1% de quadros parados, maior trecho parado 0.9 s, movimento médio 1.54.

## Cenas
1. Gancho — Você pode levar multa por uma coisa que não aconteceu.
2. Take 01 — o que declarar.
3. Take 02 — nome, prazo e quem precisa.
4. Virada — por que tanta gente esquece.
5. Take 03 — os passos.
6. Desfecho — o fecho do ano.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0103-08 --source episodes/ATIVO-D0103-08/narration_source.wav && python3 tools/build_audio.py ATIVO-D0103-08 && bash tools/render_episode.sh ATIVO-D0103-08
```
