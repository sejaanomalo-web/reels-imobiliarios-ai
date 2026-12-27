# QA — ATIVO-D0125-18 · "A casa que parou o viaduto" (Esteira Editorial Diária · grade 25/01/2027 18h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-25/ATIVO-D0125-18_a_casa_que_parou_o_viaduto.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território HISTÓRIA QUE ENSINA (fontes na Parte A do roteiro). · PULL. Modelo: **Planta técnica**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Assembleia Legislativa de São Paulo (O Viaduto do Chá e o Legislativo paulista), verbetes em português e inglês da Wikipedia e Diário do Transporte, consultados em 26/12/2026: ideia de Jules Martin em 1877; obra iniciada em 1888 e parada um mês depois pela oposição dos barões de Tatuí; decisão da Justiça em 1889; casa atacada com picaretas; inauguração em 6 de novembro de 1892; pedágio de três vinténs. Publicado no aniversário da cidade.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0125-18/narration_source.wav`.
- Narração 46.3 s · 183 palavras/min · ASR 0.968 (136/141). Vídeo 48.7 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): continua, ex, herdou, mulher.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T04**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.17 LUFS, TP -2.99 dBTP, LRA 2.80; narração -17.79 · trilha -36.64 · efeitos -39.88 LUFS; 19 eventos de efeito.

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
OK   Loudness entre -16 e -14 LUFS → -15.20 LUFS
OK   True peak ≤ -1 dBTP → -2.96 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 25.79, "duration": 48.68, "video_bitrate_kbps": 3977, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 12.1% de quadros parados, maior trecho parado 1.6 s, movimento médio 2.09.

## Cenas
1. Gancho — O primeiro viaduto de São Paulo começou a ser construído, e parou um mês depois. Por causa de uma casa.
2. Take 01 — o barão e a Justiça.
3. Take 02 — a picareta e a inauguração.
4. Virada — o dono esquecido.
5. Take 03 — três exemplos e a pergunta.
6. Desfecho — casa × nome.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0125-18 --source episodes/ATIVO-D0125-18/narration_source.wav && python3 tools/build_audio.py ATIVO-D0125-18 && bash tools/render_episode.sh ATIVO-D0125-18
```
