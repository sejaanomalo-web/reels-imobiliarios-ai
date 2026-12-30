# QA — ATIVO-D0213-15 · "Por que o um fica em cima?" (Esteira Editorial Diária · grade 13/02/2027 15h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-02-13/ATIVO-D0213-15_por_que_o_um_fica_em_cima.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território FORA DA BOLHA (fontes na Parte A do roteiro). · PUSH. Modelo: **Pictograma cinematográfico**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- American Psychological Association e 99% Invisible sobre os estudos de teclado dos laboratórios Bell (Deininger, 1960).

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0213-15/narration_source.wav`.
- Narração 43.9 s · 158 palavras/min · ASR 0.983 (114/116). Vídeo 46.3 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): discar, mude.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T01**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.09 LUFS, TP -3.00 dBTP, LRA 4.30; narração -18.56 · trilha -37.81 · efeitos -39.14 LUFS; 22 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 46.27 s (timeline 46.27 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.11 LUFS
OK   True peak ≤ -1 dBTP → -2.96 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 16.34, "duration": 46.27, "video_bitrate_kbps": 2563, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 37.7% de quadros parados, maior trecho parado 1.3 s, movimento médio 1.56.

## Cenas
1. Gancho — No celular, o um fica em cima. Na calculadora, fica embaixo. Por quê?
2. Take 01 — teclados em linha, círculo e cruz.
3. Take 02 — tempo, erros e preferência.
4. Virada — olharam gente usando.
5. Take 03 — preço, bairro, condomínio e o dedo.
6. Desfecho — o pior juiz.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0213-15 --source episodes/ATIVO-D0213-15/narration_source.wav && python3 tools/build_audio.py ATIVO-D0213-15 && bash tools/render_episode.sh ATIVO-D0213-15
```
