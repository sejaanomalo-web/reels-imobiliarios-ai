# QA — ATIVO-D0219-15 · "O QR code que funciona rasgado" (Esteira Editorial Diária · grade 19/02/2027 15h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-02-19/ATIVO-D0219-15_o_qr_code_funciona_rasgado.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território FORA DA BOLHA (fontes na Parte A do roteiro). · PUSH. Modelo: **Pictograma cinematográfico**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Páginas da Keyence e da Denso Wave a respeito dos níveis de correção de erro do QR code (7, 15, 25 e 30 por cento) e da criação para uso em fábrica, em 1994.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0219-15/narration_source.wav`.
- Narração 44.4 s · 167 palavras/min · ASR 1.000 (124/124). Vídeo 46.8 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T01**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.06 LUFS, TP -2.99 dBTP, LRA 2.90; narração -17.13 · trilha -37.44 · efeitos -38.79 LUFS; 21 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 46.78 s (timeline 46.77 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.08 LUFS
OK   True peak ≤ -1 dBTP → -2.96 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 17.08, "duration": 46.78, "video_bitrate_kbps": 2660, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 42.8% de quadros parados, maior trecho parado 0.8 s, movimento médio 2.32.

## Cenas
1. Gancho — Rasgue um pedacinho de um QR code. Muitas vezes, ele ainda funciona.
2. Take 01 — informação a mais e trinta por cento.
3. Take 02 — nasceu na fábrica.
4. Virada — o anúncio chega rasgado.
5. Take 03 — repetir o essencial e testar.
6. Desfecho — funciona pela metade.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0219-15 --source episodes/ATIVO-D0219-15/narration_source.wav && python3 tools/build_audio.py ATIVO-D0219-15 && bash tools/render_episode.sh ATIVO-D0219-15
```
