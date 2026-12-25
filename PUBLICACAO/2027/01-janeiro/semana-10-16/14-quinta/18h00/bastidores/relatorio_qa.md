# QA — ATIVO-D0114-18 · "O teste que o rei não soube" (Esteira Editorial Diária · grade 14/01/2027 18h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-14/ATIVO-D0114-18_o_teste_que_o_rei_nao_soube.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território HISTÓRIA QUE ENSINA — fonte: Wikipedia, Vasa (ship). · PULL. Modelo: **Maquete 3D**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Wikipedia, Vasa (ship), lida em 23/12/2026: trinta homens correram pelo convés, o almirante Fleming parou o teste após três corridas; o rei mandava cartas pedindo pressa; naufrágio em 10/08/1628, a cerca de 1.300 m; os detalhes do teste apareceram no inquérito.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0114-18/narration_source.wav`.
- Narração 43.6 s · 169 palavras/min · ASR 0.992 (122/123). Vídeo 45.9 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): para.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T04**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.12 LUFS, TP -2.98 dBTP, LRA 2.40; narração -19.62 · trilha -35.97 · efeitos -40.04 LUFS; 18 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 45.91 s (timeline 45.90 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.13 LUFS
OK   True peak ≤ -1 dBTP → -2.92 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 21.32, "duration": 45.91, "video_bitrate_kbps": 3453, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; placas afastadas do título; rei trazido para dentro do quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_039.png: luminância média 46 (≤ 45) / rodapé 2 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 44.1% de quadros parados, maior trecho parado 1.6 s, movimento médio 2.02.

## Cenas
1. Gancho — o navio do rei afunda e alguém já sabia.
2. O teste com 30 homens e o pare do almirante.
3. As cartas do rei e o navio que tomba.
4. Virada — o teste só aparece no inquérito.
5. Hoje: três clientes com a mesma crítica e o dono longe.
6. O aviso: o que disseram, quantos e o que dá para fazer.
7. Desfecho — dono avisado cedo.
8. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0114-18 --source episodes/ATIVO-D0114-18/narration_source.wav && python3 tools/build_audio.py ATIVO-D0114-18 && bash tools/render_episode.sh ATIVO-D0114-18
```
