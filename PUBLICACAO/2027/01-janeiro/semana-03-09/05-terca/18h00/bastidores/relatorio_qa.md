# QA — ATIVO-D0105-18 · "A escada de entulho" (Esteira Editorial Diária · grade 05/01/2027 18h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-05/ATIVO-D0105-18_a_escada_de_entulho.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território HISTÓRIA QUE ENSINA (Wikipedia, Escadaria Selarón; desenho ilustrativo, sem retrato do artista) · PULL. Modelo: **Planta técnica**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Wikipedia ('Escadaria Selarón'), lida em 23/12/2026: início em 1990, vizinhos zombaram das cores, azulejos recolhidos no início em obras e entulho, 215 degraus, 125 metros, mais de 2.000 azulejos de mais de 60 países. Desenhos ilustrativos; sem retrato do artista. A aplicação ao corretor é analogia nossa.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0105-18/narration_source.wav`.
- Narração 40.1 s · 181 palavras/min · ASR 0.983 (119/121). Vídeo 42.5 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): Selarón.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T02**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -14.98 LUFS, TP -2.98 dBTP, LRA 3.10; narração -16.63 · trilha -36.33 · efeitos -40.23 LUFS; 21 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 42.48 s (timeline 42.47 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.00 LUFS
OK   True peak ≤ -1 dBTP → -2.79 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 26.35, "duration": 42.48, "video_bitrate_kbps": 4701, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; mergulho começava antes da palavra; estúdio com metade vazia; legenda da capa sobre os degraus.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 13.2% de quadros parados, maior trecho parado 1.7 s, movimento médio 3.95.

## Cenas
1. Gancho — azulejo na escada; os vizinhos riram.
2. Rio, 1990, Jorge Selarón.
3. Cacos do ENTULHO viram degraus.
4. Hoje: 215 degraus, 125 m.
5. Virada — não esperou O CERTO; usou O QUE TINHA.
6. O estúdio que falta × o celular.
7. Uma pergunta, 30 s, sem o nome; amanhã, outra.
8. Desfecho — começa com um caco.
9. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0105-18 --source episodes/ATIVO-D0105-18/narration_source.wav && python3 tools/build_audio.py ATIVO-D0105-18 && bash tools/render_episode.sh ATIVO-D0105-18
```
