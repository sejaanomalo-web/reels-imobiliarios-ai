# QA — ATIVO-D1229-21 · "O apartamento da varanda verde" (Esteira Editorial Diária · grade 29/12/2026 21h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-29/ATIVO-D1229-21_o_apartamento_da_varanda_verde.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território IDEIA QUE MUDA O JOGO (dar um apelido a cada imóvel visitado; prática sem dado citado) · PULL. Modelo: **Pictograma cinematográfico**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Prática de atendimento; sem dados. Códigos e apelidos ilustrativos.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D1229-21/narration_source.wav`.
- Narração 38.3 s · 176 palavras/min · ASR 1.000 (112/112). Vídeo 40.6 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T05**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -14.94 LUFS, TP -2.94 dBTP, LRA 3.30; narração -17.70 · trilha -38.07 · efeitos -39.15 LUFS; 22 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 40.64 s (timeline 40.63 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -14.96 LUFS
OK   True peak ≤ -1 dBTP → -2.49 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 15.57, "duration": 40.64, "video_bitrate_kbps": 2802, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folha revisada 3× (tempo estimado e tempo real da voz); apelidos entram na palavra; sem rosto nem marca de terceiros.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 44.4% de quadros parados, maior trecho parado 1.2 s, movimento médio 1.32.

## Cenas
1. Gancho — o cliente gostou de um dos três; qual?
2. O código do corretor contra a árvore que o cliente lembra.
3. Trava — dois nomes, nenhuma escolha.
4. Virada — ele lembra do detalhe: a casa da árvore acende.
5. Método — um apelido para cada imóvel, o mesmo em todas as mensagens.
6. Desfecho — com nome, ele escolhe.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1229-21 --source episodes/ATIVO-D1229-21/narration_source.wav && python3 tools/build_audio.py ATIVO-D1229-21 && bash tools/render_episode.sh ATIVO-D1229-21
```
