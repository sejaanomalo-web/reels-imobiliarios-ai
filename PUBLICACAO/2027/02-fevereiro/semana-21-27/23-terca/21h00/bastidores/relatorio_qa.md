# QA — ATIVO-D0223-21 · "Peça uma opinião" (Esteira Editorial Diária · grade 23/02/2027 21h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-02-23/ATIVO-D0223-21_peca_uma_opiniao.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território IDEIA QUE MUDA O JOGO. · PUSH. Modelo: **Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Farnam Street, Futility Closet e Correio Braziliense para o episódio contado por Franklin na autobiografia. É relato do próprio Franklin.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0223-21/narration_source.wav`.
- Narração 53.7 s · 160 palavras/min · ASR 0.993 (142/143). Vídeo 56.1 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T02**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.22 LUFS, TP -3.00 dBTP, LRA 3.70; narração -18.11 · trilha -36.46 · efeitos -40.46 LUFS; 24 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 56.09 s (timeline 56.07 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.24 LUFS
OK   True peak ≤ -1 dBTP → -2.96 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 24.66, "duration": 56.09, "video_bitrate_kbps": 3256, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_052.png: luminância média 48 (≤ 45) / rodapé 4 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 18.4% de quadros parados, maior trecho parado 0.8 s, movimento médio 3.39.

## Cenas
1. Gancho — Um adversário fez um discurso contra Benjamin Franklin. A resposta dele? Pediu um livro emprestado.
2. Take 01 — o livro raro e o bilhete.
3. Take 02 — dois meses sem resposta.
4. Virada — cobrar e valorizar.
5. Take 03 — o pedido, o obrigado e a dúvida real.
6. Desfecho — volta para a conversa.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0223-21 --source episodes/ATIVO-D0223-21/narration_source.wav && python3 tools/build_audio.py ATIVO-D0223-21 && bash tools/render_episode.sh ATIVO-D0223-21
```
