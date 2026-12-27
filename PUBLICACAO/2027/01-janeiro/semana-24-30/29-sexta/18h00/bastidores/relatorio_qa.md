# QA — ATIVO-D0129-18 · "O sino rachado que toca até hoje" (Esteira Editorial Diária · grade 29/01/2027 18h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-29/ATIVO-D0129-18_o_sino_rachado.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território HISTÓRIA QUE ENSINA (fontes na Parte A do roteiro). · PULL. Modelo: **Planta técnica**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Parlamento do Reino Unido (parliament.uk, Big Ben: tocou em 11 de julho de 1859, rachou em setembro, ficou quatro anos em silêncio, foi girado 90 graus, ganhou martelo mais leve e a rachadura continua visível) e HistoryNet (George Airy), consultados em 27/12/2026. Outras fontes citam datas diferentes para a volta do sino.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0129-18/narration_source.wav`.
- Narração 52.9 s · 176 palavras/min · ASR 0.987 (153/155). Vídeo 55.2 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): Ben, está.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T04**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.13 LUFS, TP -3.00 dBTP, LRA 3.60; narração -18.63 · trilha -35.53 · efeitos -40.09 LUFS; 21 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 55.25 s (timeline 55.23 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.14 LUFS
OK   True peak ≤ -1 dBTP → -2.93 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 26.78, "duration": 55.25, "video_bitrate_kbps": 3616, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 18.3% de quadros parados, maior trecho parado 1.6 s, movimento médio 1.68.

## Cenas
1. Gancho — Um dos sinos mais famosos do mundo está rachado. Desde mil oitocentos e cinquenta e nove.
2. Take 01 — é o Big Ben, quatro anos calado.
3. Take 02 — o giro e o martelo mais leve.
4. Virada — voltar falando de preço.
5. Take 03 — entrada, prazo, mudança e a pergunta.
6. Desfecho — rachado e tocando.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0129-18 --source episodes/ATIVO-D0129-18/narration_source.wav && python3 tools/build_audio.py ATIVO-D0129-18 && bash tools/render_episode.sh ATIVO-D0129-18
```
