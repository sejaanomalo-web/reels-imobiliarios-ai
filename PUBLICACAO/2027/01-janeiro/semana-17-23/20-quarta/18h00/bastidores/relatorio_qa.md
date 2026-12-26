# QA — ATIVO-D0120-18 · "A cidade de mentira" (Esteira Editorial Diária · grade 20/01/2027 18h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-20/ATIVO-D0120-18_a_cidade_de_mentira.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território HISTÓRIA QUE ENSINA (assunto disputado por historiadores; fontes: Wikipedia e Russia Beyond). · PULL. Modelo: **Maquete 3D**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Wikipedia (Potemkin village) e Russia Beyond, lidos em 26/12/2026: viagem de 1787; relato publicado por Georg von Helbig a partir de 1797, que não estava na viagem e reuniu boatos da corte; Panchenko e Sebag Montefiore tratam a história como mito. Os historiadores ainda divergem sobre o quanto foi enfeitado.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0120-18/narration_source.wav`.
- Narração 42.5 s · 179 palavras/min · ASR 1.000 (127/127). Vídeo 44.8 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T04**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.05 LUFS, TP -2.96 dBTP, LRA 2.20; narração -18.39 · trilha -36.66 · efeitos -40.39 LUFS; 17 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 44.80 s (timeline 44.80 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.20 LUFS
OK   True peak ≤ -1 dBTP → -2.85 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 18.31, "duration": 44.8, "video_bitrate_kbps": 3005, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_039.png: luminância média 51 (≤ 45) / rodapé 19 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 42.7% de quadros parados, maior trecho parado 1.6 s, movimento médio 1.92.

## Cenas
1. Gancho — as cidades só com a fachada.
2. A viagem de 1787.
3. Quem publicou não estava na viagem.
4. Virada — mais enfeite do que farsa, e a versão que ficou.
5. Isto eu vi × isto o dono me contou, vou conferir.
6. Desfecho — o cliente acredita na primeira.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0120-18 --source episodes/ATIVO-D0120-18/narration_source.wav && python3 tools/build_audio.py ATIVO-D0120-18 && bash tools/render_episode.sh ATIVO-D0120-18
```
