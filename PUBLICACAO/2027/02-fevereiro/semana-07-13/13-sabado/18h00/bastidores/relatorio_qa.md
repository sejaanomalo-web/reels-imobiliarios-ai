# QA — ATIVO-D0213-18 · "O templo cortado em mil pedaços" (Esteira Editorial Diária · grade 13/02/2027 18h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-02-13/ATIVO-D0213-18_o_templo_cortado_em_mil_pedacos.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território HISTÓRIA QUE ENSINA (fontes na Parte A do roteiro). · PULL. Modelo: **Planta técnica**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- UNESCO e National Geographic sobre o salvamento dos templos da Núbia; o total de blocos varia entre 1.035 e 1.042 conforme o autor.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0213-18/narration_source.wav`.
- Narração 48.1 s · 160 palavras/min · ASR 0.981 (126/128). Vídeo 50.4 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): Abu, Simbel.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T04**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.02 LUFS, TP -3.00 dBTP, LRA 2.80; narração -17.37 · trilha -37.01 · efeitos -40.09 LUFS; 23 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 50.45 s (timeline 50.43 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.03 LUFS
OK   True peak ≤ -1 dBTP → -2.96 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 24.56, "duration": 50.45, "video_bitrate_kbps": 3633, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 21.9% de quadros parados, maior trecho parado 1.6 s, movimento médio 1.82.

## Cenas
1. Gancho — Um templo de três mil anos foi cortado em mais de mil pedaços. De propósito.
2. Take 01 — a represa.
3. Take 02 — sessenta e cinco metros mais alto.
4. Virada — o sol continua entrando.
5. Take 03 — as peças da compra e o sol do cliente.
6. Desfecho — não mexa no sol.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0213-18 --source episodes/ATIVO-D0213-18/narration_source.wav && python3 tools/build_audio.py ATIVO-D0213-18 && bash tools/render_episode.sh ATIVO-D0213-18
```
