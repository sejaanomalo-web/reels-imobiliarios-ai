# QA — ATIVO-D0219-12 · "E se toda casa vazia tivesse um taxímetro?" (Esteira Editorial Diária · grade 19/02/2027 12h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-02-19/ATIVO-D0219-12_e_se_toda_casa_vazia_tivesse_um_taximetro.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território E SE…? (hipótese e exercício autorais). · PUSH. Modelo: **Maquete 3D**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Hipótese autoral. Os valores de mil e duzentos por mês, dez mil e nove mil e seiscentos são exemplo.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0219-12/narration_source.wav`.
- Narração 46.0 s · 163 palavras/min · ASR 1.000 (125/125). Vídeo 48.4 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T03**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.26 LUFS, TP -2.99 dBTP, LRA 3.70; narração -19.00 · trilha -36.63 · efeitos -40.31 LUFS; 20 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 48.38 s (timeline 48.37 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.27 LUFS
OK   True peak ≤ -1 dBTP → -2.88 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 20.87, "duration": 48.38, "video_bitrate_kbps": 3189, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 53.4% de quadros parados, maior trecho parado 1.6 s, movimento médio 1.35.

## Cenas
1. Gancho — E se toda casa vazia tivesse um taxímetro na porta?
2. Take 01 — o gasto de um mês.
3. Take 02 — dez mil abaixo e eu espero.
4. Virada — esperar tem preço.
5. Take 03 — meses vezes o gasto.
6. Desfecho — o taxímetro corre.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0219-12 --source episodes/ATIVO-D0219-12/narration_source.wav && python3 tools/build_audio.py ATIVO-D0219-12 && bash tools/render_episode.sh ATIVO-D0219-12
```
