# QA — ATIVO-D0109-18 · "O site mais lento ganhou" (Esteira Editorial Diária · grade 09/01/2027 18h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-09/ATIVO-D0109-18_o_site_mais_lento.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território FORA DA BOLHA (estudo: Buell e Norton, The Labor Illusion, Management Science, 2011; números da busca do corretor são ilustrativos) · PUSH. Modelo: **Pictograma cinematográfico**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Ryan Buell e Michael Norton, The Labor Illusion: How Operational Transparency Increases Perceived Value, Management Science, 2011 (resumo e textos sobre o estudo lidos em 23/12/2026). Limitação: sites simulados de busca de viagem, não atendimento imobiliário.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0109-18/narration_source.wav`.
- Narração 41.5 s · 187 palavras/min · ASR 0.996 (129/129). Vídeo 43.8 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T04**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.08 LUFS, TP -2.95 dBTP, LRA 2.50; narração -19.92 · trilha -37.81 · efeitos -38.83 LUFS; 20 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 43.83 s (timeline 43.83 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.15 LUFS
OK   True peak ≤ -1 dBTP → -2.83 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 16.8, "duration": 43.83, "video_bitrate_kbps": 2801, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; celulares pequenos e etiquetas encostadas neles; etiqueta 1 MINUTO? sobre a borda do aparelho.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 37.8% de quadros parados, maior trecho parado 1.0 s, movimento médio 1.37.

## Cenas
1. Gancho — O MAIS LENTO GANHOU.
2. Dois sites: um mostra tudo na hora, o outro mostra a busca.
3. A tarde inteira vira três links.
4. Virada — trabalho no escuro.
5. 22 imóveis e os motivos de cada corte.
6. Sobraram três; só o que foi feito de verdade.
7. Desfecho — o que ficou de fora.
8. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0109-18 --source episodes/ATIVO-D0109-18/narration_source.wav && python3 tools/build_audio.py ATIVO-D0109-18 && bash tools/render_episode.sh ATIVO-D0109-18
```
