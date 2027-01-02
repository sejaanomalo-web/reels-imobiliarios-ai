# QA — ATIVO-D0306-12 · "E se a chácara não pudesse ter escritura?" (Esteira Editorial Diária · grade 06/03/2027 12h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-03-06/ATIVO-D0306-12_e_se_a_chacara_nao_tivesse_escritura.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território E SE…? (hipótese e exercício autorais). · PUSH. Modelo: **Maquete 3D**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Lei 5.868, de 1972, artigo 8º, sobre a fração mínima de parcelamento; Incra, índices básicos por município, com dois hectares em todo o Paraná.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0306-12/narration_source.wav`.
- Narração 58.9 s · 157 palavras/min · ASR 1.000 (154/154). Vídeo 61.2 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T03**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.05 LUFS, TP -3.00 dBTP, LRA 3.60; narração -16.65 · trilha -36.89 · efeitos -40.41 LUFS; 20 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 61.20 s (timeline 61.20 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.06 LUFS
OK   True peak ≤ -1 dBTP → -2.93 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 19.01, "duration": 61.2, "video_bitrate_kbps": 2222, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_036.png: luminância média 46 (≤ 45) / rodapé 3 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 64.5% de quadros parados, maior trecho parado 1.9 s, movimento médio 1.23.

## Cenas
1. Gancho — E se a chácara dos sonhos não pudesse ter escritura?
2. Take 01 — contrato na mão e promessa de escritura.
3. Take 02 — tamanho mínimo da zona rural.
4. Virada — o cartório não registra.
5. Take 03 — matrícula, prefeitura e cartório.
6. Desfecho — cerca e cartório.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0306-12 --source episodes/ATIVO-D0306-12/narration_source.wav && python3 tools/build_audio.py ATIVO-D0306-12 && bash tools/render_episode.sh ATIVO-D0306-12
```
