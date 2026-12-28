# QA — ATIVO-D0201-18 · "A cozinha feita com cronômetro" (Esteira Editorial Diária · grade 01/02/2027 18h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-02-01/ATIVO-D0201-18_a_cozinha_do_cronometro.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território HISTÓRIA QUE ENSINA (fontes na Parte A do roteiro). · PULL. Modelo: **Planta técnica**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Deutsches Historisches Museum (blog), MoMA (Counter Space) e Wikipedia (Frankfurt kitchen), consultados em 27/12/2026: apresentada em 1926; estudo de tempo com cronômetro; modelo do vagão-restaurante Mitropa; 1,90 m por 3,40 m; cerca de 10 mil unidades. A mesma documentação registra a crítica de que duas pessoas mal cabiam nela.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0201-18/narration_source.wav`.
- Narração 57.0 s · 157 palavras/min · ASR 0.955 (139/149). Vídeo 59.3 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): Lihotzky, Schütte, metro, noventa, por, quarenta, três.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T04**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.02 LUFS, TP -2.99 dBTP, LRA 3.40; narração -17.66 · trilha -37.52 · efeitos -40.31 LUFS; 20 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 59.28 s (timeline 59.27 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.04 LUFS
OK   True peak ≤ -1 dBTP → -2.94 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 29.43, "duration": 59.28, "video_bitrate_kbps": 3710, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 11.3% de quadros parados, maior trecho parado 1.6 s, movimento médio 2.1.

## Cenas
1. Gancho — Uma arquiteta mediu a cozinha com um cronômetro. Cada passo.
2. Take 01 — contou passo, espera e esforço.
3. Take 02 — a cozinha do trem e dez mil unidades.
4. Virada — ampla quanto?.
5. Take 03 — o caminho do jantar.
6. Desfecho — sete passos.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0201-18 --source episodes/ATIVO-D0201-18/narration_source.wav && python3 tools/build_audio.py ATIVO-D0201-18 && bash tools/render_episode.sh ATIVO-D0201-18
```
