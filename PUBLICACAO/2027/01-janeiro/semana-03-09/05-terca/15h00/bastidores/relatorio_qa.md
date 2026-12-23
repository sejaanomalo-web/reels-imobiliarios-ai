# QA — ATIVO-D0105-15 · "O gorila no exame" (Esteira Editorial Diária · grade 05/01/2027 15h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-05/ATIVO-D0105-15_o_gorila_no_exame.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território FORA DA BOLHA (Drew, Võ e Wolfe, 2013, PMC3964612; exame e visita em desenho próprio) · PUSH. Modelo: **Pictograma cinematográfico**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Drew, Võ & Wolfe, 'The Invisible Gorilla Strikes Again', Psychological Science, 2013 (PMC3964612), lido em 23/12/2026: 24 radiologistas, 20 não viram; gorila 48 vezes maior que o nódulo médio. A aplicação à visita é analogia nossa.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0105-15/narration_source.wav`.
- Narração 41.9 s · 166 palavras/min · ASR 0.996 (116/116). Vídeo 44.2 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T04**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.19 LUFS, TP -2.94 dBTP, LRA 3.10; narração -19.34 · trilha -37.55 · efeitos -39.02 LUFS; 21 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 44.24 s (timeline 44.23 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.19 LUFS
OK   True peak ≤ -1 dBTP → -2.73 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 15.35, "duration": 44.24, "video_bitrate_kbps": 2513, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; exame encostava no título; intervalos vazios entre cenas; rótulo cobria a figura.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 35.1% de quadros parados, maior trecho parado 1.0 s, movimento médio 1.41.

## Cenas
1. Gancho — UM GORILA NO EXAME.
2. Quase nenhum médico viu.
3. 24 radiologistas; 20 NÃO VIRAM.
4. 48 vezes o tamanho do nódulo.
5. Virada — atenção demais numa coisa só.
6. Na visita: a rachadura; sol e silêncio apagados.
7. 1ª volta: deixe olhar. 2ª volta: O QUE VOCÊ OUVE AQUI?
8. Desfecho — quem procura uma, acha uma.
9. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0105-15 --source episodes/ATIVO-D0105-15/narration_source.wav && python3 tools/build_audio.py ATIVO-D0105-15 && bash tools/render_episode.sh ATIVO-D0105-15
```
