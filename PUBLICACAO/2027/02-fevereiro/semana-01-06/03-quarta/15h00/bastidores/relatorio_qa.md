# QA — ATIVO-D0203-15 · "Dez e dez" (Esteira Editorial Diária · grade 03/02/2027 15h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-02-03/ATIVO-D0203-15_dez_e_dez.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território FORA DA BOLHA (fontes na Parte A do roteiro). · PUSH. Modelo: **Pictograma cinematográfico**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Karim, Lützenkirchen, Khedr e Khalil, Frontiers in Psychology, 2017, consultado em 27/12/2026: relógios em 10h10 aumentaram a emoção positiva e a intenção de compra em comparação com 11h30, sem que as pessoas notassem o motivo; os autores registram o uso de 10h10 em anúncios desde os anos 1950.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0203-15/narration_source.wav`.
- Narração 48.3 s · 168 palavras/min · ASR 0.985 (133/135). Vídeo 50.6 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T01**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.34 LUFS, TP -3.00 dBTP, LRA 4.10; narração -17.91 · trilha -37.07 · efeitos -38.85 LUFS; 22 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 50.65 s (timeline 50.63 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.35 LUFS
OK   True peak ≤ -1 dBTP → -2.89 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 15.98, "duration": 50.65, "video_bitrate_kbps": 2263, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 46.9% de quadros parados, maior trecho parado 1.0 s, movimento médio 1.33.

## Cenas
1. Gancho — Olhe um anúncio de relógio. Quase sempre são dez e dez.
2. Take 01 — a marca livre e o sorriso.
3. Take 02 — o teste com onze e meia.
4. Virada — o carro e a cadeira.
5. Take 03 — uma coisa só e dois passos.
6. Desfecho — não cobrir a vista.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0203-15 --source episodes/ATIVO-D0203-15/narration_source.wav && python3 tools/build_audio.py ATIVO-D0203-15 && bash tools/render_episode.sh ATIVO-D0203-15
```
