# QA — ATIVO-D0218-18 · "O elevador que fica na rua" (Esteira Editorial Diária · grade 18/02/2027 18h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-02-18/ATIVO-D0218-18_o_elevador_que_fica_na_rua.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território HISTÓRIA QUE ENSINA (fontes na Parte A do roteiro). · PULL. Modelo: **Planta técnica**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Estudo da Mobilize sobre os elevadores públicos de Salvador, Bahia Notícias e Salvador da Bahia: inauguração em 8 de dezembro de 1873, 63 metros na época e 72 metros desde a reforma de 1930. Os minutos do mercado são exemplo.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0218-18/narration_source.wav`.
- Narração 50.5 s · 165 palavras/min · ASR 0.993 (139/139). Vídeo 52.8 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T04**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.10 LUFS, TP -2.99 dBTP, LRA 3.10; narração -17.69 · trilha -37.21 · efeitos -40.16 LUFS; 20 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 52.80 s (timeline 52.80 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.12 LUFS
OK   True peak ≤ -1 dBTP → -2.96 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 25.37, "duration": 52.8, "video_bitrate_kbps": 3581, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 15.9% de quadros parados, maior trecho parado 1.6 s, movimento médio 1.57.

## Cenas
1. Gancho — Salvador tem um elevador que não fica em prédio nenhum. Fica na rua.
2. Take 01 — a cidade em dois andares.
3. Take 02 — colado no mapa, longe a pé.
4. Virada — o mapa esconde a subida.
5. Take 03 — os dois tempos.
6. Desfecho — toda rua é plana.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0218-18 --source episodes/ATIVO-D0218-18/narration_source.wav && python3 tools/build_audio.py ATIVO-D0218-18 && bash tools/render_episode.sh ATIVO-D0218-18
```
