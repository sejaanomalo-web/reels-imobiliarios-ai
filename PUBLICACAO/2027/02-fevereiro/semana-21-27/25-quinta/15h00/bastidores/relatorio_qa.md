# QA — ATIVO-D0225-15 · "O clipe que virou uma casa" (Esteira Editorial Diária · grade 25/02/2027 15h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-02-25/ATIVO-D0225-15_o_clipe_que_virou_uma_casa.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território FORA DA BOLHA (fontes na Parte A do roteiro). · PUSH. Modelo: **Pictograma cinematográfico**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- NPR, CBS News, ABC News e Wikipedia em inglês, para as catorze trocas de Kyle MacDonald entre julho de 2005 e julho de 2006 e a casa em Kipling, no Canadá.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0225-15/narration_source.wav`.
- Narração 48.6 s · 181 palavras/min · ASR 0.990 (145/147). Vídeo 51.0 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): catorze.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T01**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.04 LUFS, TP -2.98 dBTP, LRA 2.20; narração -18.76 · trilha -37.60 · efeitos -39.05 LUFS; 22 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 51.01 s (timeline 51.00 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.06 LUFS
OK   True peak ≤ -1 dBTP → -2.95 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 16.94, "duration": 51.01, "video_bitrate_kbps": 2395, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 51.1% de quadros parados, maior trecho parado 1.0 s, movimento médio 1.3.

## Cenas
1. Gancho — Este clipe de papel virou uma casa. Em um ano, com catorze trocas.
2. Take 01 — caneta, maçaneta, gerador e moto de neve.
3. Take 02 — papel num filme por uma casa.
4. Virada — aceitar a caneta.
5. Take 03 — quantos anos e três critérios.
6. Desfecho — primeiro não é o último.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0225-15 --source episodes/ATIVO-D0225-15/narration_source.wav && python3 tools/build_audio.py ATIVO-D0225-15 && bash tools/render_episode.sh ATIVO-D0225-15
```
