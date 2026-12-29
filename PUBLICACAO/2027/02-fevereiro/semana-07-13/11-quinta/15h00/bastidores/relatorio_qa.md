# QA — ATIVO-D0211-15 · "A mesinha da pizza" (Esteira Editorial Diária · grade 11/02/2027 15h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-02-11/ATIVO-D0211-15_a_mesinha_da_pizza.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território FORA DA BOLHA (fontes na Parte A do roteiro). · PUSH. Modelo: **Pictograma cinematográfico**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Mental Floss, Snopes e registro da patente US 4.498.586 (Carmela Vitale, concedida em 12/02/1985), consultados em 28/12/2026.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0211-15/narration_source.wav`.
- Narração 42.1 s · 164 palavras/min · ASR 0.962 (113/115). Vídeo 44.5 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): 1985, Vitale.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T01**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.05 LUFS, TP -2.98 dBTP, LRA 3.80; narração -16.88 · trilha -37.34 · efeitos -38.77 LUFS; 20 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 44.48 s (timeline 44.47 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.06 LUFS
OK   True peak ≤ -1 dBTP → -2.95 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 14.07, "duration": 44.48, "video_bitrate_kbps": 2268, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 53.2% de quadros parados, maior trecho parado 1.0 s, movimento médio 1.18.

## Cenas
1. Gancho — Aquela mesinha no meio da pizza tem inventora e tem patente.
2. Take 01 — a tampa grudava no queijo.
3. Take 02 — três perninhas.
4. Virada — como chega na tela dele.
5. Take 03 — mande para você primeiro.
6. Desfecho — tem que chegar inteiro.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0211-15 --source episodes/ATIVO-D0211-15/narration_source.wav && python3 tools/build_audio.py ATIVO-D0211-15 && bash tools/render_episode.sh ATIVO-D0211-15
```
