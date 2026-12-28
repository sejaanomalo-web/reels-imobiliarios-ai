# QA — ATIVO-D0203-10 · "Onde eu carrego o carro?" (Esteira Editorial Diária · grade 03/02/2027 10h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-02-03/ATIVO-D0203-10_onde_eu_carrego_o_carro.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território CORRETOR NA VIDA REAL (cena ilustrativa, sem dado estatístico). · PULL. Modelo: **Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Texto da coluna Migalhas Edilícias sobre a recarga de veículos elétricos (São Paulo, 18.403/2026) e guia SíndicoNet com normas de cada estado: exigência de projeto e responsável técnico varia.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0203-10/narration_source.wav`.
- Narração 40.7 s · 186 palavras/min · ASR 0.992 (125/126). Vídeo 43.1 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T05**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.18 LUFS, TP -2.99 dBTP, LRA 3.30; narração -18.49 · trilha -38.20 · efeitos -40.16 LUFS; 22 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 43.07 s (timeline 43.07 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.19 LUFS
OK   True peak ≤ -1 dBTP → -2.93 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 20.82, "duration": 43.07, "video_bitrate_kbps": 3605, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_039.png: luminância média 47 (≤ 45) / rodapé 4 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 12.6% de quadros parados, maior trecho parado 0.7 s, movimento médio 5.01.

## Cenas
1. Gancho — Onde eu carrego o meu carro? O cliente parou na garagem, com o cabo na mão.
2. Take 01 — ninguém sabe responder.
3. Take 02 — a extensão do oitavo andar.
4. Virada — tomada é igual a quarto.
5. Take 03 — três perguntas ao síndico.
6. Desfecho — a visita que anda.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0203-10 --source episodes/ATIVO-D0203-10/narration_source.wav && python3 tools/build_audio.py ATIVO-D0203-10 && bash tools/render_episode.sh ATIVO-D0203-10
```
