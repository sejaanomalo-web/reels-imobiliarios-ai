# QA — ATIVO-D0224-18 · "A igreja pronta sem missa" (Esteira Editorial Diária · grade 24/02/2027 18h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-02-24/ATIVO-D0224-18_a_igreja_pronta_sem_missa.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território HISTÓRIA QUE ENSINA (fontes na Parte A do roteiro). · PULL. Modelo: **Planta técnica**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Prefeitura de Belo Horizonte, para a construção entre 1942 e 1943 e a primeira missa em 11 de abril de 1959; enciclopédia Wikipedia em inglês, para a recusa do arcebispo; Serasa, Jusbrasil e QuintoAndar, para habite-se, averbação e financiamento.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0224-18/narration_source.wav`.
- Narração 59.4 s · 159 palavras/min · ASR 0.974 (152/157). Vídeo 61.7 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): Niemeyer, habite.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T04**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.24 LUFS, TP -2.96 dBTP, LRA 3.30; narração -19.72 · trilha -38.30 · efeitos -40.31 LUFS; 22 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 61.74 s (timeline 61.73 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.25 LUFS
OK   True peak ≤ -1 dBTP → -2.91 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 29.75, "duration": 61.74, "video_bitrate_kbps": 3593, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 23.7% de quadros parados, maior trecho parado 1.6 s, movimento médio 1.51.

## Cenas
1. Gancho — Esta igreja ficou pronta. E passou mais de quinze anos sem uma missa.
2. Take 01 — Niemeyer, Portinari e 1943.
3. Take 02 — arcebispo, cachorro e 1959.
4. Virada — pronta não é liberada.
5. Take 03 — habite-se e três medidas.
6. Desfecho — ver e conferir.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0224-18 --source episodes/ATIVO-D0224-18/narration_source.wav && python3 tools/build_audio.py ATIVO-D0224-18 && bash tools/render_episode.sh ATIVO-D0224-18
```
