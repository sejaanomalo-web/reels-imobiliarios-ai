# QA — ATIVO-D1226-12 · "O dono como comprador" (Esteira Editorial Diária · grade 26/12/2026 12h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-26/ATIVO-D1226-12_o_dono_como_comprador.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território E SE…? (o dono visitando o próprio imóvel como comprador) · PUSH. Modelo: **Pictograma cinematográfico**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Premissa editorial (E SE…?); sem estatística; situação ilustrativa.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D1226-12/narration_source.wav`.
- Narração 36.5 s · 189 palavras/min · ASR 1.000 (115/115). Vídeo 38.9 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T03**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.07 LUFS, TP -2.91 dBTP, LRA 2.20; narração -18.88 · trilha -37.17 · efeitos -39.15 LUFS; 25 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 38.87 s (timeline 38.87 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.09 LUFS
OK   True peak ≤ -1 dBTP → -2.79 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 13.42, "duration": 38.87, "video_bitrate_kbps": 2499, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folha revisada 2×; ajustes: marcação h_proprietario corrigida, paradas afastadas da borda esquerda, pílulas fora da faixa da legenda.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 40.5% de quadros parados, maior trecho parado 0.8 s, movimento médio 1.28.

## Cenas
1. Gancho — E SE O DONO VISITASSE COMO COMPRADOR? pictograma diante do prédio.
2. PELO CAMINHO DE QUEM VISITA: portaria → elevador → corredor → porta.
3. O QUE ELE NÃO VÊ MAIS: lâmpada queimada, porta que range, mancha no teto do banheiro.
4. QUEM MORA SE ACOSTUMA / QUEM VISITA VÊ TUDO.
5. ANTES DE ANUNCIAR, FAÇA O PERCURSO: lista ANTES DA 1ª VISITA com checks.
6. O DONO VÊ PRIMEIRO + fecho SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1226-12 --source episodes/ATIVO-D1226-12/narration_source.wav && python3 tools/build_audio.py ATIVO-D1226-12 && bash tools/render_episode.sh ATIVO-D1226-12
```
