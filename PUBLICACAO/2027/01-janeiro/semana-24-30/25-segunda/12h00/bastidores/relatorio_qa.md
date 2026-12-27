# QA — ATIVO-D0125-12 · "E se o prédio tivesse uma caixa-preta?" (Esteira Editorial Diária · grade 25/01/2027 12h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-25/ATIVO-D0125-12_a_caixa_preta_do_predio.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território E SE…? (hipótese e exercício autorais). · PUSH. Modelo: **Maquete 3D**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Hipótese autoral; prática recomendada em textos do SíndicoNet e do Correio Braziliense consultados em 26/12/2026 (decisões e problemas ficam registrados nas atas; taxa extra aprovada antes da venda pode sobrar para quem compra). Três atas é sugestão da ATIVO. Exemplos ilustrativos.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0125-12/narration_source.wav`.
- Narração 42.3 s · 176 palavras/min · ASR 0.992 (123/124). Vídeo 44.6 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): para.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T03**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.31 LUFS, TP -2.99 dBTP, LRA 3.90; narração -18.38 · trilha -36.82 · efeitos -40.26 LUFS; 19 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 44.65 s (timeline 44.63 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.32 LUFS
OK   True peak ≤ -1 dBTP → -2.88 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 17.86, "duration": 44.65, "video_bitrate_kbps": 2939, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_038.png: luminância média 48 (≤ 45) / rodapé 2 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 48.8% de quadros parados, maior trecho parado 1.5 s, movimento médio 1.48.

## Cenas
1. Gancho — E se todo prédio tivesse uma caixa-preta, igual à do avião?
2. Take 01 — o que a caixa guardaria.
3. Take 02 — o nome dela.
4. Virada — a taxa antes do boleto.
5. Take 03 — quantas pedir e o que procurar.
6. Desfecho — antes × depois.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0125-12 --source episodes/ATIVO-D0125-12/narration_source.wav && python3 tools/build_audio.py ATIVO-D0125-12 && bash tools/render_episode.sh ATIVO-D0125-12
```
