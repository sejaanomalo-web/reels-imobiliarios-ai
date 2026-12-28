# QA — ATIVO-D0131-15 · "O museu olha os seus pés" (Esteira Editorial Diária · grade 31/01/2027 15h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-31/ATIVO-D0131-15_o_museu_olha_os_seus_pes.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território FORA DA BOLHA (fontes na Parte A do roteiro). · PUSH. Modelo: **Pictograma cinematográfico**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Estudos de observação de visitantes (timing and tracking): Universidade de Cambridge, Museums (guia Visitor Observation), Yalowitz e Bronnenkant, Visitor Studies, 2009, e Beverly Serrell, consultados em 27/12/2026. O próprio método avisa que ficar muito tempo pode ser interesse ou confusão.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0131-15/narration_source.wav`.
- Narração 47.0 s · 167 palavras/min · ASR 1.000 (131/131). Vídeo 49.3 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T01**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.12 LUFS, TP -2.99 dBTP, LRA 3.60; narração -17.50 · trilha -37.16 · efeitos -38.87 LUFS; 20 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 49.30 s (timeline 49.30 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.15 LUFS
OK   True peak ≤ -1 dBTP → -2.97 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 16.77, "duration": 49.3, "video_bitrate_kbps": 2458, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 47.4% de quadros parados, maior trecho parado 1.4 s, movimento médio 1.34.

## Cenas
1. Gancho — Você está num museu. E alguém está olhando para os seus pés.
2. Take 01 — o mapa de onde você parou.
3. Take 02 — todo mundo diz gostei.
4. Virada — quatro minutos na varanda.
5. Take 03 — três anotações e a pergunta.
6. Desfecho — a boca e o pé.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0131-15 --source episodes/ATIVO-D0131-15/narration_source.wav && python3 tools/build_audio.py ATIVO-D0131-15 && bash tools/render_episode.sh ATIVO-D0131-15
```
