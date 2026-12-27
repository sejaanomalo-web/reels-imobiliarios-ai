# QA — ATIVO-D0130-18 · "O site que foi bater de porta em porta" (Esteira Editorial Diária · grade 30/01/2027 18h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-30/ATIVO-D0130-18_de_porta_em_porta.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território HISTÓRIA QUE ENSINA (fontes na Parte A do roteiro). · PULL. Modelo: **Planta técnica**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- First Round Review (caso Airbnb: receita de cerca de US$ 200 por semana, fotos refeitas pessoalmente, receita semanal dobrada para US$ 400), Paul Graham (ensaio The Airbnbs) e TechCrunch, consultados em 27/12/2026. Fontes divergem sobre o preço da câmera, que não é citado.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0130-18/narration_source.wav`.
- Narração 54.3 s · 164 palavras/min · ASR 0.993 (147/148). Vídeo 56.6 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): esta.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T04**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.06 LUFS, TP -3.00 dBTP, LRA 3.20; narração -16.85 · trilha -37.14 · efeitos -40.03 LUFS; 20 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 56.64 s (timeline 56.63 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.07 LUFS
OK   True peak ≤ -1 dBTP → -2.95 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 27.42, "duration": 56.64, "video_bitrate_kbps": 3611, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 11.7% de quadros parados, maior trecho parado 1.6 s, movimento médio 2.23.

## Cenas
1. Gancho — Eles tinham um site. E foram bater de porta em porta. Por quê?
2. Take 01 — duzentos dólares e fotos ruins.
3. Take 02 — foram pessoalmente, e dobrou.
4. Virada — você só não voltou lá.
5. Take 03 — três anúncios e o que mudou.
6. Desfecho — atrás da porta.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0130-18 --source episodes/ATIVO-D0130-18/narration_source.wav && python3 tools/build_audio.py ATIVO-D0130-18 && bash tools/render_episode.sh ATIVO-D0130-18
```
