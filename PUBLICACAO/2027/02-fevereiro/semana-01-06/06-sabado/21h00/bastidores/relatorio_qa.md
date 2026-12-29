# QA — ATIVO-D0206-21 · "A cadeira no quarto vazio" (Esteira Editorial Diária · grade 06/02/2027 21h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-02-06/ATIVO-D0206-21_a_cadeira_no_quarto_vazio.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território IDEIA QUE MUDA O JOGO. · PUSH. Modelo: **Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Attention, Perception & Psychophysics (Springer) e estudo no PubMed Central (PMC8479574), consultados em 27/12/2026: um objeto de tamanho conhecido ajuda a julgar tamanho, principalmente quando a imagem tem poucas outras pistas.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0206-21/narration_source.wav`.
- Narração 42.6 s · 174 palavras/min · ASR 0.980 (121/124). Vídeo 45.0 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): fotografou, malas, porta.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T02**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.16 LUFS, TP -2.99 dBTP, LRA 3.40; narração -18.68 · trilha -38.32 · efeitos -40.48 LUFS; 22 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 44.97 s (timeline 44.97 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.17 LUFS
OK   True peak ≤ -1 dBTP → -2.97 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 20.48, "duration": 44.97, "video_bitrate_kbps": 3380, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_041.png: luminância média 47 (≤ 45) / rodapé 4 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 9.6% de quadros parados, maior trecho parado 0.9 s, movimento médio 4.25.

## Cenas
1. Gancho — Coloque uma cadeira no quarto vazio antes da foto.
2. Take 01 — mas é desse tamanho?.
3. Take 02 — quarto ou closet.
4. Virada — o olho mede o resto.
5. Take 03 — dobrável, peito e lente normal.
6. Desfecho — ele mede.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0206-21 --source episodes/ATIVO-D0206-21/narration_source.wav && python3 tools/build_audio.py ATIVO-D0206-21 && bash tools/render_episode.sh ATIVO-D0206-21
```
