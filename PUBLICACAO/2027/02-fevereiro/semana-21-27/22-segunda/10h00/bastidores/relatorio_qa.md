# QA — ATIVO-D0222-10 · "Quem é?" (Esteira Editorial Diária · grade 22/02/2027 10h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-02-22/ATIVO-D0222-10_quem_e.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território CORRETOR NA VIDA REAL (cena ilustrativa, sem dado estatístico). · PULL. Modelo: **Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Situação autoral de rotina; nomes e quantidades fictícios.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0222-10/narration_source.wav`.
- Narração 40.3 s · 202 palavras/min · ASR 0.989 (134/136). Vídeo 42.6 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): mande.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T05**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -14.96 LUFS, TP -2.96 dBTP, LRA 3.00; narração -17.22 · trilha -38.32 · efeitos -40.40 LUFS; 24 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 42.65 s (timeline 42.63 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -14.98 LUFS
OK   True peak ≤ -1 dBTP → -2.75 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 19.2, "duration": 42.65, "video_bitrate_kbps": 3340, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_039.png: luminância média 47 (≤ 45) / rodapé 4 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 12.0% de quadros parados, maior trecho parado 0.7 s, movimento médio 3.81.

## Cenas
1. Gancho — Você manda mensagem para o cliente. E ele responde: quem é?
2. Take 01 — três imóveis e a camisa.
3. Take 02 — cinco corretores sem nome salvo.
4. Virada — lembra do imóvel, esqueceu de quem era.
5. Take 03 — a primeira linha e a mensagem na saída.
6. Desfecho — ajude ele a lembrar.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0222-10 --source episodes/ATIVO-D0222-10/narration_source.wav && python3 tools/build_audio.py ATIVO-D0222-10 && bash tools/render_episode.sh ATIVO-D0222-10
```
