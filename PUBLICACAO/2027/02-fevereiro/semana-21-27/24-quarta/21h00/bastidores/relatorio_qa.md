# QA — ATIVO-D0224-21 · "Como foi da última vez?" (Esteira Editorial Diária · grade 24/02/2027 21h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-02-24/ATIVO-D0224-21_como_foi_da_ultima_vez.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território IDEIA QUE MUDA O JOGO. · PUSH. Modelo: **Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Protocolos de avaliação pré-anestésica de hospitais universitários federais (HC-UFMG) e NYSORA, para as perguntas sobre anestesia anterior e alergia.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0224-21/narration_source.wav`.
- Narração 55.0 s · 184 palavras/min · ASR 0.988 (167/169). Vídeo 57.3 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): escolha.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T02**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.05 LUFS, TP -2.96 dBTP, LRA 2.40; narração -17.90 · trilha -37.98 · efeitos -40.29 LUFS; 24 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 57.34 s (timeline 57.33 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.07 LUFS
OK   True peak ≤ -1 dBTP → -2.66 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 26.09, "duration": 57.34, "video_bitrate_kbps": 3377, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_053.png: luminância média 47 (≤ 45) / rodapé 4 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 20.3% de quadros parados, maior trecho parado 0.7 s, movimento médio 3.55.

## Cenas
1. Gancho — Antes da cirurgia, o anestesista faz uma pergunta que o corretor quase nunca faz: como foi da última vez?
2. Take 01 — o passado muda o plano.
3. Take 02 — papel, taxa e silêncio.
4. Virada — a desconfiança não é com você.
5. Take 03 — a pergunta e um cuidado.
6. Desfecho — ouvir antes de contar.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0224-21 --source episodes/ATIVO-D0224-21/narration_source.wav && python3 tools/build_audio.py ATIVO-D0224-21 && bash tools/render_episode.sh ATIVO-D0224-21
```
