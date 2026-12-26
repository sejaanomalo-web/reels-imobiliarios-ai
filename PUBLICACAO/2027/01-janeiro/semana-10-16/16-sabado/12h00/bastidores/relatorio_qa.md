# QA — ATIVO-D0116-12 · "E se você mandasse para o concorrente?" (Esteira Editorial Diária · grade 16/01/2027 12h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-16/ATIVO-D0116-12_e_se_voce_mandasse_para_o_concorrente.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território E SE…? (hipótese autoral, nomes fictícios; parceria sempre por escrito e com licença do cliente). · PUSH. Modelo: **Pictograma cinematográfico**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Hipótese autoral. Nome da colega fictício.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0116-12/narration_source.wav`.
- Narração 34.5 s · 186 palavras/min · ASR 0.981 (105/107). Vídeo 36.8 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T03**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.21 LUFS, TP -2.94 dBTP, LRA 3.50; narração -20.12 · trilha -37.29 · efeitos -38.86 LUFS; 20 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 36.84 s (timeline 36.83 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.23 LUFS
OK   True peak ≤ -1 dBTP → -2.89 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 12.92, "duration": 36.84, "video_bitrate_kbps": 2544, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; rótulos das figuras movidos para cima, longe da legenda.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 41.7% de quadros parados, maior trecho parado 1.0 s, movimento médio 1.47.

## Cenas
1. Gancho — da sua porta para a do concorrente.
2. O bairro que você não atende e as três semanas perdidas.
3. Falar a verdade e apresentar a colega.
4. Virada — perde uma visita, ganha confiança.
5. Parceria escrita, licença do cliente e “como foi?”.
6. Desfecho — a próxima mudança volta à sua porta.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0116-12 --source episodes/ATIVO-D0116-12/narration_source.wav && python3 tools/build_audio.py ATIVO-D0116-12 && bash tools/render_episode.sh ATIVO-D0116-12
```
