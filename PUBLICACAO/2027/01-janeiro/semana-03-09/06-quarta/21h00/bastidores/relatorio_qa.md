# QA — ATIVO-D0106-21 · "Agora vai ponto PDF" (Esteira Editorial Diária · grade 06/01/2027 21h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-06/ATIVO-D0106-21_agora_vai.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território IDEIA QUE MUDA O JOGO (situação ilustrativa, sem dado estatístico) · PUSH. Modelo: **Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Situação de rotina, ilustrativa, sem dado estatístico.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0106-21/narration_source.wav`.
- Narração 36.8 s · 181 palavras/min · ASR 0.991 (110/111). Vídeo 39.1 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): Aí.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T01**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -14.99 LUFS, TP -2.98 dBTP, LRA 2.70; narração -17.79 · trilha -38.41 · efeitos -40.37 LUFS; 23 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 39.10 s (timeline 39.10 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.01 LUFS
OK   True peak ≤ -1 dBTP → -2.71 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 20.73, "duration": 39.1, "video_bitrate_kbps": 3979, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; mesa entrando atrasada; carimbo sobre a legenda no desfecho.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_035.png: luminância média 47 (≤ 45) / rodapé 4 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 8.5% de quadros parados, maior trecho parado 0.9 s, movimento médio 5.18.

## Cenas
1. Gancho — documento final, agora vai.PDF.
2. Duas semanas depois, na mesa da família: VOU MOSTRAR!
3. 30 arquivos parecidos; NÃO ACHOU.
4. Ele mostra o de outro corretor.
5. Virada — o trabalho estava lá, só não tinha nome.
6. ANTES DE ENVIAR: o que é, qual imóvel, quem mandou.
7. Desfecho — o arquivo AINDA TRABALHANDO.
8. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0106-21 --source episodes/ATIVO-D0106-21/narration_source.wav && python3 tools/build_audio.py ATIVO-D0106-21 && bash tools/render_episode.sh ATIVO-D0106-21
```
