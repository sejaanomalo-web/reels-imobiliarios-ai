# QA — ATIVO-D0107-18 · "A torre que ninguém empurrou" (Esteira Editorial Diária · grade 07/01/2027 18h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-07/ATIVO-D0107-18_a_torre_que_ninguem_empurrou.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território HISTÓRIA QUE ENSINA (Wikipedia, Leaning Tower of Pisa; desenho sem escala) · PULL. Modelo: **Planta técnica**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Wikipedia, Leaning Tower of Pisa (fechada em 7/1/1990; 870 toneladas de chumbo a partir de 1993; retirada de 38 m³ de solo sob o lado elevado; 45 cm de recuo; reaberta em 15/12/2001), lida em 23/12/2026.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0107-18/narration_source.wav`.
- Narração 51.5 s · 162 palavras/min · ASR 0.947 (134/139). Vídeo 53.9 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): 1990, 2001, baixo, fechada.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T02**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.06 LUFS, TP -2.95 dBTP, LRA 2.60; narração -20.76 · trilha -37.32 · efeitos -40.02 LUFS; 23 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 53.87 s (timeline 53.87 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.08 LUFS
OK   True peak ≤ -1 dBTP → -2.90 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 32.79, "duration": 53.87, "video_bitrate_kbps": 4607, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; caixa encostando na casa; saída da folha 2 cedo demais.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 14.1% de quadros parados, maior trecho parado 1.6 s, movimento médio 2.21.

## Cenas
1. Gancho — NINGUÉM EMPURROU; tiraram terra.
2. Pisa, 1990: fechada.
3. Chumbo do outro lado: quase nada.
4. Terra do lado alto: ELA VOLTOU 45 cm.
5. Virada — MAIS FORÇA? Tire o que atrapalha.
6. O caminho do cliente: documento, banco, horário.
7. TIRE UMA ETAPA.
8. Desfecho — reaberta, ainda torta.
9. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0107-18 --source episodes/ATIVO-D0107-18/narration_source.wav && python3 tools/build_audio.py ATIVO-D0107-18 && bash tools/render_episode.sh ATIVO-D0107-18
```
