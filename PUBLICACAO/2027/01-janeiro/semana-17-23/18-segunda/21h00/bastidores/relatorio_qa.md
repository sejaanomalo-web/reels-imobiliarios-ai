# QA — ATIVO-D0118-21 · "Ouça a sua ligação" (Esteira Editorial Diária · grade 18/01/2027 21h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-18/ATIVO-D0118-21_ouca_a_sua_ligacao.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território IDEIA QUE MUDA O JOGO (exercício autoral com colega que sabe da gravação). · PUSH. Modelo: **Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Exercício de prática, autoral. Sem dado estatístico.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0118-21/narration_source.wav`.
- Narração 40.2 s · 154 palavras/min · ASR 0.990 (102/103). Vídeo 42.6 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): ensaie.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T02**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.13 LUFS, TP -2.98 dBTP, LRA 4.50; narração -18.51 · trilha -38.06 · efeitos -39.98 LUFS; 21 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 42.58 s (timeline 42.57 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.14 LUFS
OK   True peak ≤ -1 dBTP → -2.81 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 20.41, "duration": 42.58, "video_bitrate_kbps": 3572, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_038.png: luminância média 47 (≤ 45) / rodapé 4 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 17.6% de quadros parados, maior trecho parado 1.1 s, movimento médio 4.61.

## Cenas
1. Gancho — atleta assiste ao próprio jogo; e a sua ligação?
2. A vergonha e a lembrança de que foi bem.
3. A gravação: três perguntas seguidas e o cliente cortado.
4. Virada — o cliente ouviu tudo; só você não.
5. Ensaie com um colega, grave e conte três coisas.
6. Desfecho — na próxima, mude uma.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0118-21 --source episodes/ATIVO-D0118-21/narration_source.wav && python3 tools/build_audio.py ATIVO-D0118-21 && bash tools/render_episode.sh ATIVO-D0118-21
```
