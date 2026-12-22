# QA — ATIVO-D1228-10 · "Cadê o resto?" (Esteira Editorial Diária · grade 28/12/2026 10h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-28/ATIVO-D1228-10_cade_o_resto.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território CORRETOR NA VIDA REAL (anúncio com área total; área privativa × total; NBR 12721) · PULL. Modelo: **Planta técnica**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Conceitos de área privativa, área comum e área total (ABNT NBR 12721; guias Itaú, QuintoAndar, Chaves na Mão, Monitor do Mercado); a fala não afirma se a vaga entra na privativa (fontes divergem) e diz 'às vezes'. Situação e números ilustrativos.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D1228-10/narration_source.wav`.
- Narração 40.5 s · 170 palavras/min · ASR 0.978 (112/115). Vídeo 42.8 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): setenta.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T01**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -14.95 LUFS, TP -2.94 dBTP, LRA 3.20; narração -18.00 · trilha -36.42 · efeitos -40.32 LUFS; 25 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 42.84 s (timeline 42.83 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -14.96 LUFS
OK   True peak ≤ -1 dBTP → -2.70 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 26.03, "duration": 42.84, "video_bitrate_kbps": 4599, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folha revisada 3×: cartão do anúncio cobria a cota da privativa e depois o selo; reposicionado e rótulo encurtado.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 15.7% de quadros parados, maior trecho parado 1.6 s, movimento médio 1.82.

## Cenas
1. Gancho — CADÊ O RESTO? planta com a cota 70 m² e o cliente entrando.
2. ERA A ÁREA TOTAL: corredor e hall hachurados em vermelho.
3. DENTRO, BEM MENOR: privativa acesa em verde.
4. NÃO DIZIA QUAL ÁREA: carimbo NÃO ERA FALSO.
5. Mergulho no anúncio: área privativa com o nome, matrícula, o que a total inclui.
6. Fecho: VISITA SEM SUSTO; CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1228-10 --source episodes/ATIVO-D1228-10/narration_source.wav && python3 tools/build_audio.py ATIVO-D1228-10 && bash tools/render_episode.sh ATIVO-D1228-10
```
