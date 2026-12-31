# QA — ATIVO-D0223-15 · "O queijo que explica acidente" (Esteira Editorial Diária · grade 23/02/2027 15h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-02-23/ATIVO-D0223-15_o_queijo_que_explica_acidente.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território FORA DA BOLHA (fontes na Parte A do roteiro). · PUSH. Modelo: **Pictograma cinematográfico**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- PSNet, da agência de saúde AHRQ, e SKYbrary, de segurança aérea, para o modelo de James Reason e a ressalva sobre barreiras com falha em comum.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0223-15/narration_source.wav`.
- Narração 56.0 s · 166 palavras/min · ASR 0.994 (154/155). Vídeo 58.4 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T01**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.25 LUFS, TP -2.99 dBTP, LRA 4.50; narração -18.77 · trilha -36.27 · efeitos -38.99 LUFS; 23 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 58.37 s (timeline 58.37 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.26 LUFS
OK   True peak ≤ -1 dBTP → -2.93 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 19.28, "duration": 58.37, "video_bitrate_kbps": 2380, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 51.5% de quadros parados, maior trecho parado 1.3 s, movimento médio 1.29.

## Cenas
1. Gancho — Um queijo cheio de furos ajuda a explicar acidente de avião.
2. Take 01 — cada proteção é uma fatia.
3. Take 02 — furos que se alinham.
4. Virada — três conferências da mesma pessoa.
5. Take 03 — colega, cliente e amanhã.
6. Desfecho — furo em outro lugar.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0223-15 --source episodes/ATIVO-D0223-15/narration_source.wav && python3 tools/build_audio.py ATIVO-D0223-15 && bash tools/render_episode.sh ATIVO-D0223-15
```
