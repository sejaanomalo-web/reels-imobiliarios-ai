# QA — ATIVO-D1231-21 · "O cone do furacão" (Esteira Editorial Diária · grade 31/12/2026 21h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-31/ATIVO-D1231-21_o_cone_do_furacao.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território IDEIA QUE MUDA O JOGO (cone de previsão do NHC/NOAA; faixa de 3 a 6 meses é exemplo) · PUSH. Modelo: **Pictograma cinematográfico**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- National Hurricane Center/NOAA, 'Definition of the NHC Track Forecast Cone' (nhc.noaa.gov/aboutcone.shtml), lida em 23/12/2026: o cone representa a trajetória provável do centro da tempestade, com círculos dimensionados para conter dois terços dos erros de previsão de 5 anos. A fala não diz que o cone mostra o tamanho do furacão nem a área de estrago. 'De três a seis meses' é exemplo, dito como exemplo.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D1231-21/narration_source.wav`.
- Narração 41.9 s · 176 palavras/min · ASR 0.996 (123/123). Vídeo 44.2 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T04**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -14.95 LUFS, TP -2.98 dBTP, LRA 2.80; narração -16.74 · trilha -38.14 · efeitos -39.03 LUFS; 22 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 44.20 s (timeline 44.20 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -14.97 LUFS
OK   True peak ≤ -1 dBTP → -2.77 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 15.79, "duration": 44.2, "video_bitrate_kbps": 2596, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folha revisada 2×; pílulas fora do cone e da borda; respiro entre as linhas do título. O cone é apresentado como trajetória provável, não como área de dano.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 38.8% de quadros parados, maior trecho parado 0.9 s, movimento médio 1.22.

## Cenas
1. Gancho — em quanto tempo você vende?
2. O furacão: o ponto único riscado e o cone que abre.
3. Dado novo, cone refeito.
4. Virada — prazo de venda é previsão; no quarto mês, a cobrança.
5. Método — a faixa, o que encurta, o que alonga, avisar quando mudar.
6. Desfecho — a faixa no começo.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1231-21 --source episodes/ATIVO-D1231-21/narration_source.wav && python3 tools/build_audio.py ATIVO-D1231-21 && bash tools/render_episode.sh ATIVO-D1231-21
```
