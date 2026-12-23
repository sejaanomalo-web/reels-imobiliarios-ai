# QA — ATIVO-D0103-21 · "A décima segunda visita" (Esteira Editorial Diária · grade 03/01/2027 21h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-03/ATIVO-D0103-21_a_decima_segunda_visita.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território IDEIA QUE MUDA O JOGO (custo afundado; Arkes e Blumer, 1985; situação ilustrativa) · PUSH. Modelo: **Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Conceito de custo afundado (Arkes e Blumer, 1985, 'The Psychology of Sunk Cost'); Wikipedia ('Sunk cost'), consultada em 23/12/2026. Situação ilustrativa.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0103-21/narration_source.wav`.
- Narração 46.5 s · 163 palavras/min · ASR 1.000 (126/126). Vídeo 48.8 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T01**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.00 LUFS, TP -2.98 dBTP, LRA 4.20; narração -18.43 · trilha -38.06 · efeitos -40.09 LUFS; 21 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 48.81 s (timeline 48.80 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.02 LUFS
OK   True peak ≤ -1 dBTP → -2.88 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 26.77, "duration": 48.81, "video_bitrate_kbps": 4127, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; seta aparecia como risco antes de abrir.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_044.png: luminância média 48 (≤ 45) / rodapé 4 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 9.2% de quadros parados, maior trecho parado 0.7 s, movimento médio 3.74.

## Cenas
1. Gancho — doze portas: 12ª VISITA.
2. AGORA VOU ATÉ O FIM.
3. 3 meses, 20 áudios, 2 sábados; TUDO FORA?
4. A âncora: CUSTO AFUNDADO.
5. O que gastou × o que pode ganhar.
6. Virada — os meses NÃO VOLTAM.
7. SE ELE CHEGASSE HOJE? Critérios novos ou pausa com data.
8. Desfecho — próximo passo.
9. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0103-21 --source episodes/ATIVO-D0103-21/narration_source.wav && python3 tools/build_audio.py ATIVO-D0103-21 && bash tools/render_episode.sh ATIVO-D0103-21
```
