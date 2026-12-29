# QA — ATIVO-D1231-08 · "O aumento no boleto" (Esteira Editorial Diária · grade 31/12/2026 08h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-31/ATIVO-D1231-08_o_aumento_no_boleto.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território AGORA · PUSH. Modelo: **Planta técnica**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- FGV IBRE, divulgação de 29/12/2026: IGP-M de dezembro +0,43% e alta de 6,73% em 2026 (Canal Rural e Tribuna do Sertão, 29/12/2026), confirmada pela série 189 do Banco Central lida em 29/12/2026; em 2025 o índice fechou em -1,05%. Conta própria: 2.000 x 1,0673 = 2.134,60, ou R$ 134,60 a mais por mês, dito como cerca de cento e trinta e cinco. O aluguel de R$ 2.000 é ilustrativo. Só vale para contrato que usa o IGP-M e faz aniversário em janeiro.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D1231-08/narration_source.wav`.
- Narração 45.1 s · 190 palavras/min · ASR 0.972 (138/143). Vídeo 47.4 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): IGP, M, reais.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T03**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.15 LUFS, TP -3.00 dBTP, LRA 2.60; narração -18.15 · trilha -36.86 · efeitos -39.94 LUFS; 19 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 47.45 s (timeline 47.43 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.17 LUFS
OK   True peak ≤ -1 dBTP → -2.96 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 23.39, "duration": 47.45, "video_bitrate_kbps": 3683, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 16.1% de quadros parados, maior trecho parado 1.6 s, movimento médio 1.86.

## Cenas
1. Gancho — Tem aluguel que vai subir quase sete por cento em janeiro. E o inquilino ainda não sabe.
2. Take 01 — o índice e quanto pesa.
3. Take 02 — por que o inquilino não espera.
4. Virada — o momento do susto.
5. Take 03 — os passos de hoje.
6. Desfecho — o que está em jogo.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1231-08 --source episodes/ATIVO-D1231-08/narration_source.wav && python3 tools/build_audio.py ATIVO-D1231-08 && bash tools/render_episode.sh ATIVO-D1231-08
```
