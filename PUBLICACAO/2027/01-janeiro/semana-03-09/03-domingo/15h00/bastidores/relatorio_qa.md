# QA — ATIVO-D0103-15 · "Os aviões que voltaram" (Esteira Editorial Diária · grade 03/01/2027 15h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-03/ATIVO-D0103-15_os_avioes_que_voltaram.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território FORA DA BOLHA (Abraham Wald, 1943, via Wikipedia; furos e resposta ilustrativos) · PUSH. Modelo: **Maquete 3D**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Wikipedia ('Survivorship bias'; Statistical Research Group, Universidade Columbia, memorandos de Abraham Wald, 1943); consultada em 23/12/2026. A cena dos militares querendo blindar os furos é popular e não documentada, por isso não é afirmada. Posições dos furos são ilustrativas.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0103-15/narration_source.wav`.
- Narração 42.3 s · 170 palavras/min · ASR 0.988 (119/120). Vídeo 44.6 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): Wald.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T04**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.14 LUFS, TP -2.90 dBTP, LRA 2.60; narração -20.03 · trilha -36.47 · efeitos -40.43 LUFS; 19 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 44.61 s (timeline 44.60 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.16 LUFS
OK   True peak ≤ -1 dBTP → -2.67 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 23.77, "duration": 44.61, "video_bitrate_kbps": 4002, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; asas saíam do quadro; avião que cai cobria o título; aviso de exemplo cobria a legenda.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_032.png: luminância média 45 (≤ 45) / rodapé 3 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 47.0% de quadros parados, maior trecho parado 1.7 s, movimento médio 1.56.

## Cenas
1. Gancho — furos nas asas; o perigo onde não havia furo.
2. Wald: só os que voltaram.
3. Motor quase sem marca; o avião que não voltou.
4. Virada — quem visitou na luz, quem nem veio no escuro.
5. Cinco acendem: O QUE FALTOU PARA VIR?
6. A resposta que se repete é o ponto fraco.
7. Desfecho — vá perguntar.
8. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0103-15 --source episodes/ATIVO-D0103-15/narration_source.wav && python3 tools/build_audio.py ATIVO-D0103-15 && bash tools/render_episode.sh ATIVO-D0103-15
```
