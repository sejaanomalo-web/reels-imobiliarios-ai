# QA — ATIVO-D0216-15 · "A cola que não colava" (Esteira Editorial Diária · grade 16/02/2027 15h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-02-16/ATIVO-D0216-15_a_cola_que_nao_colava.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território FORA DA BOLHA (fontes na Parte A do roteiro). · PUSH. Modelo: **Pictograma cinematográfico**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Lemelson-MIT, History e National Inventors Hall of Fame sobre Spencer Silver e Art Fry, da 3M; as fontes divergem entre 1973 e 1974 para a ideia do marcador, por isso a fala diz anos depois.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0216-15/narration_source.wav`.
- Narração 46.3 s · 174 palavras/min · ASR 0.974 (130/134). Vídeo 48.7 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): Post, avise, it.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T01**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.19 LUFS, TP -2.99 dBTP, LRA 3.40; narração -18.36 · trilha -36.97 · efeitos -38.66 LUFS; 19 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 48.68 s (timeline 48.67 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.21 LUFS
OK   True peak ≤ -1 dBTP → -2.95 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 15.33, "duration": 48.68, "video_bitrate_kbps": 2258, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 37.0% de quadros parados, maior trecho parado 0.8 s, movimento médio 1.31.

## Cenas
1. Gancho — O Post-it nasceu de uma cola que não colava direito.
2. Take 01 — queria forte e saiu fraca.
3. Take 02 — o coral e o marcador.
4. Virada — serve porque sai.
5. Take 03 — a frase com horário e saída.
6. Desfecho — fácil de soltar.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0216-15 --source episodes/ATIVO-D0216-15/narration_source.wav && python3 tools/build_audio.py ATIVO-D0216-15 && bash tools/render_episode.sh ATIVO-D0216-15
```
