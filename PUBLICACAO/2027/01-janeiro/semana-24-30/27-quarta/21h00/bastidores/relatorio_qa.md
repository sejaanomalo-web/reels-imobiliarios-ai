# QA — ATIVO-D0127-21 · "O boneco cinza no WhatsApp do cliente" (Esteira Editorial Diária · grade 27/01/2027 21h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-27/ATIVO-D0127-21_quem_e_esse_no_whatsapp.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território IDEIA QUE MUDA O JOGO. · PUSH. Modelo: **Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Blog do WhatsApp (nov/2025, volta do recado), Tecnoblog e Canaltech (privacidade do perfil: todos ou meus contatos), consultados em 26/12/2026. Sem dado estatístico.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0127-21/narration_source.wav`.
- Narração 45.2 s · 180 palavras/min · ASR 0.985 (134/136). Vídeo 47.6 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T02**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.10 LUFS, TP -2.99 dBTP, LRA 4.00; narração -18.61 · trilha -38.02 · efeitos -40.12 LUFS; 21 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 47.62 s (timeline 47.60 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.12 LUFS
OK   True peak ≤ -1 dBTP → -2.92 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 22.83, "duration": 47.62, "video_bitrate_kbps": 3575, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_043.png: luminância média 47 (≤ 45) / rodapé 4 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 13.7% de quadros parados, maior trecho parado 0.9 s, movimento médio 7.27.

## Cenas
1. Gancho — O cliente novo recebeu a sua mensagem. Sabe o que aparece para ele?
2. Take 01 — o que aparece para o cliente.
3. Take 02 — o medo de golpe.
4. Virada — o boneco cinza da privacidade.
5. Take 03 — o teste e os quatro acertos.
6. Desfecho — que ele veja você.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0127-21 --source episodes/ATIVO-D0127-21/narration_source.wav && python3 tools/build_audio.py ATIVO-D0127-21 && bash tools/render_episode.sh ATIVO-D0127-21
```
