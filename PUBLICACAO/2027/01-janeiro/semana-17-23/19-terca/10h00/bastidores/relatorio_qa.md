# QA — ATIVO-D0119-10 · "Meu primo também é corretor" (Esteira Editorial Diária · grade 19/01/2027 10h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-19/ATIVO-D0119-10_meu_primo_e_corretor.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território CORRETOR NA VIDA REAL (cena ilustrativa, sem dado estatístico). · PULL. Modelo: **Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Situação de rotina, ilustrativa. Sem dado estatístico.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0119-10/narration_source.wav`.
- Narração 37.9 s · 165 palavras/min · ASR 0.971 (101/104). Vídeo 40.3 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): Sorri, chamado.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T05**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.02 LUFS, TP -2.95 dBTP, LRA 3.50; narração -17.78 · trilha -38.18 · efeitos -40.10 LUFS; 20 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 40.28 s (timeline 40.27 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.03 LUFS
OK   True peak ≤ -1 dBTP → -2.76 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 19.59, "duration": 40.28, "video_bitrate_kbps": 3629, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_036.png: luminância média 47 (≤ 45) / rodapé 4 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 13.2% de quadros parados, maior trecho parado 1.0 s, movimento médio 4.88.

## Cenas
1. Gancho — o dono conta que o primo também é corretor.
2. O corretor imagina o final e guarda a pasta.
3. A pista: se o primo resolvesse, ele não teria chamado.
4. Virada — é medo de briga no almoço de domingo.
5. Pergunte o que ele já fez, mostre o que falta com data e ofereça parceria por escrito.
6. Desfecho — o primo fica na família e o imóvel anda.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0119-10 --source episodes/ATIVO-D0119-10/narration_source.wav && python3 tools/build_audio.py ATIVO-D0119-10 && bash tools/render_episode.sh ATIVO-D0119-10
```
