# QA — ATIVO-D0124-15 · "A pergunta do bibliotecário" (Esteira Editorial Diária · grade 24/01/2027 15h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-24/ATIVO-D0124-15_a_pergunta_do_bibliotecario.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território FORA DA BOLHA (fontes na Parte A do roteiro). · PUSH. Modelo: **Pictograma cinematográfico**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Entrevista de referência, prática formal da biblioteconomia, estudada por Robert S. Taylor (Question-Negotiation and Information Seeking in Libraries, College & Research Libraries, 1968); textos de apoio consultados em 26/12/2026 (Pikas, 2007, e material do curso LBSCI 730, CUNY). O exemplo do gato é ilustrativo.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0124-15/narration_source.wav`.
- Narração 42.9 s · 178 palavras/min · ASR 0.996 (127/127). Vídeo 45.2 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T01**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.10 LUFS, TP -3.00 dBTP, LRA 3.50; narração -17.66 · trilha -37.11 · efeitos -39.01 LUFS; 21 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 45.25 s (timeline 45.23 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.12 LUFS
OK   True peak ≤ -1 dBTP → -2.96 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 14.67, "duration": 45.25, "video_bitrate_kbps": 2332, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 45.0% de quadros parados, maior trecho parado 1.0 s, movimento médio 1.43.

## Cenas
1. Gancho — Você pede um livro, e o bibliotecário responde com uma pergunta. Por quê?
2. Take 01 — o ofício por trás da pergunta.
3. Take 02 — o gato e a folha.
4. Virada — o pedido do cliente.
5. Take 03 — três motivos, três buscas.
6. Desfecho — linha e motivo.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0124-15 --source episodes/ATIVO-D0124-15/narration_source.wav && python3 tools/build_audio.py ATIVO-D0124-15 && bash tools/render_episode.sh ATIVO-D0124-15
```
