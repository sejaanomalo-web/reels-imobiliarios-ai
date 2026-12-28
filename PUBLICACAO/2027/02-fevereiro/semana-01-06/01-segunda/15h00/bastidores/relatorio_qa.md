# QA — ATIVO-D0201-15 · "Melhor assim, ou assim?" (Esteira Editorial Diária · grade 01/02/2027 15h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-02-01/ATIVO-D0201-15_um_ou_dois.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território FORA DA BOLHA (fontes na Parte A do roteiro). · PUSH. Modelo: **Pictograma cinematográfico**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- University of Waterloo (Optometry), All About Vision e Healio, consultados em 27/12/2026: o aparelho de refração compara lentes duas a duas, e a resposta do paciente orienta o grau; dizer que as duas parecem iguais também é resposta útil.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0201-15/narration_source.wav`.
- Narração 49.5 s · 181 palavras/min · ASR 1.000 (149/149). Vídeo 51.8 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T01**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.24 LUFS, TP -2.99 dBTP, LRA 3.30; narração -18.00 · trilha -37.26 · efeitos -38.87 LUFS; 21 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 51.84 s (timeline 51.83 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.25 LUFS
OK   True peak ≤ -1 dBTP → -2.96 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 16.48, "duration": 51.84, "video_bitrate_kbps": 2280, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 48.7% de quadros parados, maior trecho parado 0.9 s, movimento médio 1.26.

## Cenas
1. Gancho — Melhor assim? Ou assim? Você já ouviu isso no exame de vista.
2. Take 01 — um ou dois, dois ou três.
3. Take 02 — ninguém perguntou o grau.
4. Virada — não sei o que eu quero.
5. Take 03 — três rodadas e os motivos.
6. Desfecho — ele sabia escolher.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0201-15 --source episodes/ATIVO-D0201-15/narration_source.wav && python3 tools/build_audio.py ATIVO-D0201-15 && bash tools/render_episode.sh ATIVO-D0201-15
```
