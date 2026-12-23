# QA — ATIVO-D1230-18 · "A sala que ninguém usava" (Esteira Editorial Diária · grade 30/12/2026 18h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-30/ATIVO-D1230-18_a_sala_que_ninguem_usava.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território HISTÓRIA QUE ENSINA (sala de visitas e sala de estar; Wikipedia, Parlour e Living room) · PULL. Modelo: **Maquete 3D**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Wikipedia ('Living room': Edward Bok, editor da Ladies' Home Journal, defendeu o termo living room para o cômodo então chamado parlour; 'Parlour'). Páginas lidas em 22/12/2026: a sala da frente era usada tradicionalmente aos domingos ou em ocasiões formais; Bok defendia que o espaço fosse 'lived in', e não uma sala cara e raramente usada. A fala evita a lenda da 'death room', sem fonte primária, e não diz que Bok inventou o termo.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D1230-18/narration_source.wav`.
- Narração 43.9 s · 167 palavras/min · ASR 0.988 (121/122). Vídeo 46.2 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): dezenove.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T02**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.03 LUFS, TP -2.94 dBTP, LRA 3.10; narração -18.03 · trilha -37.51 · efeitos -40.78 LUFS; 22 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 46.21 s (timeline 46.20 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.04 LUFS
OK   True peak ≤ -1 dBTP → -1.84 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 24.13, "duration": 46.21, "video_bitrate_kbps": 3916, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folha revisada 2×; câmera recuada (a maquete encostava na borda).
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_039.png: luminância média 48 (≤ 45) / rodapé 2 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 53.1% de quadros parados, maior trecho parado 1.6 s, movimento médio 1.4.

## Cenas
1. Gancho — a casa em corte com a sala da frente vazia.
2. Século 19 — a sala fechada, usada aos domingos e em visita formal.
3. Por volta de 1900 — SALA DE ESTAR: o cômodo acende.
4. Virada — a planta mostra cômodos, a vida mostra os usados.
5. Método — qual cômodo fica fechado hoje?
6. Desfecho — só os cômodos que o cliente vai usar.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1230-18 --source episodes/ATIVO-D1230-18/narration_source.wav && python3 tools/build_audio.py ATIVO-D1230-18 && bash tools/render_episode.sh ATIVO-D1230-18
```
