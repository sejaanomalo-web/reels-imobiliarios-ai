# QA — ATIVO-D0104-08 · "O falso corretor" (Esteira Editorial Diária · grade 04/01/2027 08h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-04/ATIVO-D0104-08_o_falso_corretor.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território AGORA (Tribuna Hoje, 28/12/2026, com dados do Creci de Alagoas). Mensagens e número de registro ilustrativos. · PUSH. Modelo: **Pictograma cinematográfico**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Tribuna Hoje, 28/12/2026 (balanço do conselho de Alagoas: mais de 225 autuações por exercício ilegal; sinais citados pelo diretor de fiscalização: valor bem abaixo do mercado e pedido de antecipação; passo a passo da consulta). Tribuna do Agreste, mesma data, traz o mesmo total e avisa que o balanço anual completo não foi localizado. A reação do cliente é observação de rotina, sem estatística.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0104-08/narration_source.wav`.
- Narração 41.6 s · 186 palavras/min · ASR 0.977 (126/129). Vídeo 43.9 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): Creci, duzentas.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T03**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.08 LUFS, TP -3.00 dBTP, LRA 2.70; narração -16.35 · trilha -37.79 · efeitos -38.84 LUFS; 20 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 43.90 s (timeline 43.90 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.09 LUFS
OK   True peak ≤ -1 dBTP → -3.01 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 15.4, "duration": 43.9, "video_bitrate_kbps": 2544, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folha de quadros conferida em 29/12.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 50.9% de quadros parados, maior trecho parado 0.9 s, movimento médio 1.3.

## Cenas
1. Gancho — duas figuras iguais, uma perde a máscara.
2. Take 01 — mais de 225 autuações em Alagoas em 2026.
3. Take 02 — preço baixo demais e dinheiro adiantado.
4. Virada — o cliente some com medo.
5. Take 03 — três linhas: registro, consulta no Creci e nada de dinheiro antes da visita.
6. Desfecho — quem é de verdade mostra primeiro.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0104-08 --source episodes/ATIVO-D0104-08/narration_source.wav && python3 tools/build_audio.py ATIVO-D0104-08 && bash tools/render_episode.sh ATIVO-D0104-08
```
