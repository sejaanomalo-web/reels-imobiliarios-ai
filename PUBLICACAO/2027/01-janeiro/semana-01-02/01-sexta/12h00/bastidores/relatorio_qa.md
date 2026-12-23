# QA — ATIVO-D0101-12 · "E se ele dormisse lá?" (Esteira Editorial Diária · grade 01/01/2027 12h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-01/ATIVO-D0101-12_e_se_ele_dormisse_la.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território E SE…? (premissa hipotética; maquete ilustrativa, fora de escala) · PUSH. Modelo: **Maquete 3D**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Premissa hipotética (território E SE…?); sem dados.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0101-12/narration_source.wav`.
- Narração 38.8 s · 186 palavras/min · ASR 1.000 (120/120). Vídeo 41.1 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T03**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.17 LUFS, TP -2.97 dBTP, LRA 4.60; narração -19.59 · trilha -36.94 · efeitos -40.63 LUFS; 22 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 41.11 s (timeline 41.10 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.20 LUFS
OK   True peak ≤ -1 dBTP → -2.71 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 21.81, "duration": 41.11, "video_bitrate_kbps": 3982, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; voz refeita para o texto bater 100% com a fala; câmera mais aberta, elevador e cachorro dentro do quadro; títulos em uma linha.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_030.png: luminância média 46 (≤ 45) / rodapé 3 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 42.2% de quadros parados, maior trecho parado 1.6 s, movimento médio 1.9.

## Cenas
1. Gancho — o cliente dorme no apartamento.
2. 22h, a rua; 3h, o elevador e o cachorro.
3. 6h, o sol na cama.
4. A visita de 20 minutos não mostra.
5. Virada — contar como é a noite.
6. Método — quem mora lá, a rua à noite, 30 segundos.
7. Desfecho — o cliente recebe e acende.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0101-12 --source episodes/ATIVO-D0101-12/narration_source.wav && python3 tools/build_audio.py ATIVO-D0101-12 && bash tools/render_episode.sh ATIVO-D0101-12
```
