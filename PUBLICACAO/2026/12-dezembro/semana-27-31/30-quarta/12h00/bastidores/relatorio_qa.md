# QA — ATIVO-D1230-12 · "E se o imóvel viesse com bula?" (Esteira Editorial Diária · grade 30/12/2026 12h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-30/ATIVO-D1230-12_e_se_o_imovel_viesse_com_bula.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território E SE…? (hipótese: o imóvel com bula; sem dados) · PUSH. Modelo: **Pictograma cinematográfico**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Premissa hipotética (território E SE…?); sem dados.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D1230-12/narration_source.wav`.
- Narração 42.1 s · 167 palavras/min · ASR 0.987 (115/117). Vídeo 44.4 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T03**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -14.98 LUFS, TP -2.98 dBTP, LRA 3.10; narração -18.13 · trilha -37.22 · efeitos -39.02 LUFS; 23 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 44.44 s (timeline 44.43 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -14.99 LUFS
OK   True peak ≤ -1 dBTP → -2.65 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 14.93, "duration": 44.44, "video_bitrate_kbps": 2426, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folha revisada 2×; zoom da saída reduzido (cortava a bula à esquerda).
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 41.5% de quadros parados, maior trecho parado 1.1 s, movimento médio 1.28.

## Cenas
1. Gancho — a bula sai da casa e desdobra.
2. Indicado para / contraindicado para, com os três carros e uma vaga.
3. Parece estranho — a visita perdida deixa de acontecer.
4. Virada — o anúncio que admite um limite.
5. Método — duas linhas só com fatos: vagas, escadas, barulho, distância.
6. Desfecho — a visita errada se afasta e a certa chega.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1230-12 --source episodes/ATIVO-D1230-12/narration_source.wav && python3 tools/build_audio.py ATIVO-D1230-12 && bash tools/render_episode.sh ATIVO-D1230-12
```
