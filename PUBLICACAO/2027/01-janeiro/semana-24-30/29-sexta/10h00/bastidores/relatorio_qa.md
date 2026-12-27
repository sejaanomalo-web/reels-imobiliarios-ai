# QA — ATIVO-D0129-10 · "Tem uma câmera na sala" (Esteira Editorial Diária · grade 29/01/2027 10h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-29/ATIVO-D0129-10_tem_uma_camera_na_sala.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território CORRETOR NA VIDA REAL (cena ilustrativa, sem dado estatístico). · PULL. Modelo: **Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Situação de rotina, ilustrativa e bem-humorada. Sem dado estatístico e sem orientação jurídica.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0129-10/narration_source.wav`.
- Narração 44.8 s · 174 palavras/min · ASR 0.992 (129/130). Vídeo 47.1 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): está.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T05**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.11 LUFS, TP -2.97 dBTP, LRA 4.60; narração -18.51 · trilha -38.02 · efeitos -40.27 LUFS; 20 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 47.10 s (timeline 47.10 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.12 LUFS
OK   True peak ≤ -1 dBTP → -2.91 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 23.16, "duration": 47.1, "video_bitrate_kbps": 3671, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_043.png: luminância média 47 (≤ 45) / rodapé 4 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 15.3% de quadros parados, maior trecho parado 0.8 s, movimento médio 5.99.

## Cenas
1. Gancho — No meio da visita, o cliente aponta para o teto. Isso aí é uma câmera?
2. Take 01 — o proprietário está assistindo.
3. Take 02 — defeito e valor foram ouvidos.
4. Virada — o corretor também não sabia.
5. Take 03 — três perguntas, o aviso e a regra do preço.
6. Desfecho — quem cuida do cliente.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0129-10 --source episodes/ATIVO-D0129-10/narration_source.wav && python3 tools/build_audio.py ATIVO-D0129-10 && bash tools/render_episode.sh ATIVO-D0129-10
```
