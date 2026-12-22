# QA — ATIVO-D1229-12 · "E se o anúncio dissesse por quê?" (Esteira Editorial Diária · grade 29/12/2026 12h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-29/ATIVO-D1229-12_e_se_o_anuncio_dissesse_por_que.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território E SE…? (premissa hipotética) · PUSH. Modelo: **Pictograma cinematográfico**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Premissa hipotética e prática de atendimento; sem dados. A fala não recomenda expor dívida, separação ou urgência.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D1229-12/narration_source.wav`.
- Narração 36.6 s · 170 palavras/min · ASR 1.000 (104/104). Vídeo 39.0 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T03**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -14.95 LUFS, TP -2.95 dBTP, LRA 2.60; narração -18.32 · trilha -37.60 · efeitos -39.01 LUFS; 24 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 38.98 s (timeline 38.97 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -14.97 LUFS
OK   True peak ≤ -1 dBTP → -2.64 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 13.6, "duration": 38.98, "video_bitrate_kbps": 2530, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folha revisada 2×; pílulas subidas (y 1150) e casa recentrada.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 37.0% de quadros parados, maior trecho parado 1.0 s, movimento médio 1.39.

## Cenas
1. Gancho — o comprador, a casa e a placa À VENDA: por que estão vendendo?
2. Sem resposta, ícones de suspeita em vermelho (barulho, infiltração, algo escondido).
3. A placa ganha MUDANÇA DE CIDADE e a suspeita apaga.
4. Virada — PRESSA e APERTO riscados: nem todo motivo vai no anúncio.
5. Método — corretor e proprietário combinam a resposta verdadeira e curta.
6. Desfecho — resposta pronta vira confiança.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1229-12 --source episodes/ATIVO-D1229-12/narration_source.wav && python3 tools/build_audio.py ATIVO-D1229-12 && bash tools/render_episode.sh ATIVO-D1229-12
```
