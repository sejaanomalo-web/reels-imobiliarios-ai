# QA — ATIVO-D0210-12 · "E se o cliente cobrasse a tarde que perdeu?" (Esteira Editorial Diária · grade 10/02/2027 12h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-02-10/ATIVO-D0210-12_e_se_o_cliente_cobrasse_a_tarde.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território E SE…? (hipótese e exercício autorais). · PUSH. Modelo: **Maquete 3D**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Hipótese autoral. Sem dado estatístico.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0210-12/narration_source.wav`.
- Narração 40.3 s · 180 palavras/min · ASR 0.983 (119/121). Vídeo 42.6 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): conta, para.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T03**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.34 LUFS, TP -2.99 dBTP, LRA 3.60; narração -19.54 · trilha -36.10 · efeitos -40.10 LUFS; 19 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 42.60 s (timeline 42.60 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.35 LUFS
OK   True peak ≤ -1 dBTP → -2.92 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 19.27, "duration": 42.6, "video_bitrate_kbps": 3356, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 44.7% de quadros parados, maior trecho parado 1.6 s, movimento médio 1.77.

## Cenas
1. Gancho — E se o cliente pudesse cobrar de você a tarde que perdeu?
2. Take 01 — três vezes o mesmo não.
3. Take 02 — a conta da tarde.
4. Virada — o dado que faltava.
5. Take 03 — a pergunta antes de marcar.
6. Desfecho — o que ele não aceita.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0210-12 --source episodes/ATIVO-D0210-12/narration_source.wav && python3 tools/build_audio.py ATIVO-D0210-12 && bash tools/render_episode.sh ATIVO-D0210-12
```
