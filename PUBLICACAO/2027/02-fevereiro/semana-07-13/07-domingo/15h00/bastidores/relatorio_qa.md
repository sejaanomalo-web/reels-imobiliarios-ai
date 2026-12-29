# QA — ATIVO-D0207-15 · "O bico do trem-bala" (Esteira Editorial Diária · grade 07/02/2027 15h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-02-07/ATIVO-D0207-15_o_bico_do_trem_bala.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território FORA DA BOLHA (fontes na Parte A do roteiro). · PUSH. Modelo: **Pictograma cinematográfico**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Trellis, Interesting Engineering e Ferrovial, consultados em 28/12/2026: Eiji Nakatsu, engenheiro da JR West e observador de pássaros, inspirou o nariz do trem-bala série 500 no bico do martim-pescador para reduzir o estrondo dos túneis; o trem entrou em serviço em 1997.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0207-15/narration_source.wav`.
- Narração 45.4 s · 168 palavras/min · ASR 0.980 (125/127). Vídeo 47.7 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): para, tenho.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T01**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -14.98 LUFS, TP -3.00 dBTP, LRA 3.00; narração -18.71 · trilha -36.60 · efeitos -39.00 LUFS; 23 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 47.70 s (timeline 47.70 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -14.99 LUFS
OK   True peak ≤ -1 dBTP → -2.96 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 15.48, "duration": 47.7, "video_bitrate_kbps": 2333, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 38.7% de quadros parados, maior trecho parado 0.9 s, movimento médio 1.52.

## Cenas
1. Gancho — Um passarinho consertou o trem-bala do Japão.
2. Take 01 — o estrondo do túnel.
3. Take 02 — o bico do martim-pescador.
4. Virada — a notícia seca.
5. Take 03 — aviso, fato e amanhã.
6. Desfecho — o estrondo, não.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0207-15 --source episodes/ATIVO-D0207-15/narration_source.wav && python3 tools/build_audio.py ATIVO-D0207-15 && bash tools/render_episode.sh ATIVO-D0207-15
```
