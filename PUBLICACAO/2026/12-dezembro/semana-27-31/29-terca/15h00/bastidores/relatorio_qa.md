# QA — ATIVO-D1229-15 · "A volta dos bombeiros" (Esteira Editorial Diária · grade 29/12/2026 15h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-29/ATIVO-D1229-15_a_volta_dos_bombeiros.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território FORA DA BOLHA (avaliação de 360° dos bombeiros; Fire Engineering, Firehouse) · PUSH. Modelo: **Planta técnica**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Doutrina de combate a incêndio: '360-degree size-up' (Fire Engineering, 'Size Up the Rear' e 'Performing a 361'; Firehouse, 'Completing the 360-Degree Size-Up'): volta completa na edificação antes de entrar, porque riscos nos fundos já contribuíram para mortes de bombeiros.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D1229-15/narration_source.wav`.
- Narração 38.7 s · 187 palavras/min · ASR 0.983 (118/121). Vídeo 41.1 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): sessenta, trezentos.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T01**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.09 LUFS, TP -2.95 dBTP, LRA 4.60; narração -18.92 · trilha -37.40 · efeitos -40.39 LUFS; 24 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 41.07 s (timeline 41.07 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.11 LUFS
OK   True peak ≤ -1 dBTP → -2.22 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 23.13, "duration": 41.07, "video_bitrate_kbps": 4243, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folha revisada 2×; chamadas afastadas do selo da prancha.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 17.6% de quadros parados, maior trecho parado 1.9 s, movimento médio 1.63.

## Cenas
1. Gancho — planta de situação; a rota de 360° em volta do prédio.
2. Frente: fumaça; fundos: fogo, alguém preso, saída.
3. Selo dos manuais: pular a volta custa caro.
4. Virada — o prédio vira IMÓVEL À VENDA; cartão O QUARTEIRÃO.
5. Método — a volta a pé no quarteirão: janela dos fundos, obra ao lado, bar na esquina, ponto de ônibus.
6. Desfecho — quem conhece responde antes.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1229-15 --source episodes/ATIVO-D1229-15/narration_source.wav && python3 tools/build_audio.py ATIVO-D1229-15 && bash tools/render_episode.sh ATIVO-D1229-15
```
