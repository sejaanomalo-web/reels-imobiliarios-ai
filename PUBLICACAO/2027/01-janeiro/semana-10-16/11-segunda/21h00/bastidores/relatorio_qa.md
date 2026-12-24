# QA — ATIVO-D0111-21 · "Elogio não é interesse" (Esteira Editorial Diária · grade 11/01/2027 21h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-11/ATIVO-D0111-21_elogio_nao_e_interesse.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território IDEIA QUE MUDA O JOGO (situação ilustrativa, sem dado estatístico) · PUSH. Modelo: **Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Observação de rotina, sem dado estatístico; a fala usa 'pode ser'.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0111-21/narration_source.wav`.
- Narração 38.7 s · 163 palavras/min · ASR 0.990 (104/105). Vídeo 41.1 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): onde.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T02**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -14.98 LUFS, TP -2.94 dBTP, LRA 2.60; narração -18.99 · trilha -38.37 · efeitos -40.09 LUFS; 21 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 41.07 s (timeline 41.07 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -14.99 LUFS
OK   True peak ≤ -1 dBTP → -2.79 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 19.69, "duration": 41.07, "video_bitrate_kbps": 3574, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; trena aparece antes e estica na palavra; geladeira e casa afastadas do selo; carimbo afastado da legenda.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_037.png: luminância média 47 (≤ 45) / rodapé 4 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 14.1% de quadros parados, maior trecho parado 1.0 s, movimento médio 3.94.

## Cenas
1. Gancho — ela elogia tudo.
2. Ela some.
3. Ele reclama do armário, da tomada, da geladeira.
4. Ele volta com a trena.
5. Virada — educação × mudança na cabeça.
6. Não defenda o armário.
7. O que você precisa guardar aqui?
8. O que você mudaria primeiro?
9. Desfecho — arrastando o sofá.
10. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0111-21 --source episodes/ATIVO-D0111-21/narration_source.wav && python3 tools/build_audio.py ATIVO-D0111-21 && bash tools/render_episode.sh ATIVO-D0111-21
```
