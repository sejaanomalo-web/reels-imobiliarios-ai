# QA — ATIVO-D1231-12 · "E se a carteira zerasse?" (Esteira Editorial Diária · grade 31/12/2026 12h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-31/ATIVO-D1231-12_e_se_a_carteira_zerasse.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território E SE…? (hipótese; casas e motivos ilustrativos) · PUSH. Modelo: **Pictograma cinematográfico**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Premissa hipotética (território E SE…?); sem dados.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D1231-12/narration_source.wav`.
- Narração 39.6 s · 188 palavras/min · ASR 0.988 (122/124). Vídeo 41.9 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): primeiro.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T03**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.15 LUFS, TP -2.98 dBTP, LRA 3.20; narração -17.87 · trilha -38.18 · efeitos -39.01 LUFS; 22 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 41.92 s (timeline 41.90 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.16 LUFS
OK   True peak ≤ -1 dBTP → -2.87 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 14.57, "duration": 41.92, "video_bitrate_kbps": 2519, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folha revisada 2×; pílulas dos motivos separadas; respiro entre as linhas do título.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 51.0% de quadros parados, maior trecho parado 1.1 s, movimento médio 0.96.

## Cenas
1. Gancho — a folhinha vira e a carteira apaga.
2. A regra — só volta o que você captaria hoje.
3. Três voltam; preço parado, chave difícil e dono sumido ficam de fora.
4. Virada — os de fora ainda ocupam o tempo.
5. Método — lista, conversa com o dono, muda ou sai.
6. Desfecho — só o que você escolheria outra vez.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1231-12 --source episodes/ATIVO-D1231-12/narration_source.wav && python3 tools/build_audio.py ATIVO-D1231-12 && bash tools/render_episode.sh ATIVO-D1231-12
```
