# QA — ATIVO-D0130-12 · "E se a sua mensagem saísse no alto-falante do ônibus?" (Esteira Editorial Diária · grade 30/01/2027 12h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-30/ATIVO-D0130-12_e_se_a_mensagem_saisse_no_onibus.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território E SE…? (hipótese e exercício autorais). · PUSH. Modelo: **Maquete 3D**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Hipótese autoral e bem-humorada. Sem dado estatístico.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0130-12/narration_source.wav`.
- Narração 43.9 s · 164 palavras/min · ASR 0.987 (118/120). Vídeo 46.2 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): alto, falante.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T03**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.19 LUFS, TP -2.99 dBTP, LRA 3.70; narração -18.13 · trilha -36.10 · efeitos -40.14 LUFS; 18 eventos de efeito.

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
OK   Loudness entre -16 e -14 LUFS → -15.22 LUFS
OK   True peak ≤ -1 dBTP → -2.95 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 19.07, "duration": 46.21, "video_bitrate_kbps": 3039, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_040.png: luminância média 45 (≤ 45) / rodapé 2 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 43.2% de quadros parados, maior trecho parado 1.6 s, movimento médio 1.51.

## Cenas
1. Gancho — E se cada mensagem sua saísse no alto-falante do ônibus?
2. Take 01 — a cobrança em público.
3. Take 02 — ela desce e bloqueia.
4. Virada — a mensagem chega no meio do dia.
5. Take 03 — notícia, metade ou apagar.
6. Desfecho — a regra do ônibus.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0130-12 --source episodes/ATIVO-D0130-12/narration_source.wav && python3 tools/build_audio.py ATIVO-D0130-12 && bash tools/render_episode.sh ATIVO-D0130-12
```
