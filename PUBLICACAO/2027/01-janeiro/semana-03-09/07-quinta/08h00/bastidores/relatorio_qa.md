# QA — ATIVO-D0107-08 · "O cliente que esperou 2027" (Esteira Editorial Diária · grade 07/01/2027 08h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-07/ATIVO-D0107-08_o_cliente_que_esperou_2027.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território AGORA · PUSH. Modelo: **Pictograma cinematográfico**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- CMN, norma 5.255 e o voto que explica a transição até cem por cento, lidos no site de normas do BCB, sem adiamento na busca de hoje; texto do blog ImobiBrasil que responde se vale esperar.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0107-08/narration_source.wav`.
- Narração 49.7 s · 181 palavras/min · ASR 0.987 (149/150). Vídeo 52.0 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): primeiro.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T01**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.22 LUFS, TP -2.98 dBTP, LRA 3.40; narração -17.38 · trilha -37.32 · efeitos -38.75 LUFS; 20 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 52.05 s (timeline 52.03 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.23 LUFS
OK   True peak ≤ -1 dBTP → -2.94 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 17.31, "duration": 52.05, "video_bitrate_kbps": 2398, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 43.9% de quadros parados, maior trecho parado 1.1 s, movimento médio 1.44.

## Cenas
1. Gancho — Seu cliente esperou dois mil e vinte e sete para financiar. Chegou. E agora?
2. Take 01 — o que começou no dia primeiro.
3. Take 02 — o que a regra não faz.
4. Virada — data não é número.
5. Take 03 — pergunta, ficha, simulação e dois caminhos.
6. Desfecho — o número decide.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0107-08 --source episodes/ATIVO-D0107-08/narration_source.wav && python3 tools/build_audio.py ATIVO-D0107-08 && bash tools/render_episode.sh ATIVO-D0107-08
```
