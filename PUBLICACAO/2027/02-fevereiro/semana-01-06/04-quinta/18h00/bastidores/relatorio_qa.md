# QA — ATIVO-D0204-18 · "O túnel dos dois lados" (Esteira Editorial Diária · grade 04/02/2027 18h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-02-04/ATIVO-D0204-18_o_tunel_dos_dois_lados.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território HISTÓRIA QUE ENSINA (fontes na Parte A do roteiro). · PULL. Modelo: **Planta técnica**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- History.com, Institution of Civil Engineers (ICE) e apresentação técnica francesa sobre o túnel da Mancha, consultados em 27/12/2026: encontro do túnel de serviço em 1º de dezembro de 1990, a cerca de 22 km da Inglaterra e 16 km da França; desvio lateral de 358 mm; máquinas guiadas a laser.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0204-18/narration_source.wav`.
- Narração 59.2 s · 138 palavras/min · ASR 0.982 (135/136). Vídeo 61.6 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): 1990.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T04**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.25 LUFS, TP -2.99 dBTP, LRA 4.70; narração -18.39 · trilha -37.74 · efeitos -40.38 LUFS; 22 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 61.57 s (timeline 61.57 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.25 LUFS
OK   True peak ≤ -1 dBTP → -2.93 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 30.78, "duration": 61.57, "video_bitrate_kbps": 3738, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_022.png: luminância média 50 (≤ 45) / rodapé 11 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 20.0% de quadros parados, maior trecho parado 1.6 s, movimento médio 1.89.

## Cenas
1. Gancho — Dois times cavaram o mesmo túnel. Um de cada país. Debaixo do mar.
2. Take 01 — quase quarenta quilômetros no escuro.
3. Take 02 — 36 cm e o laser.
4. Virada — dois times na venda.
5. Take 03 — a mesma mensagem toda semana.
6. Desfecho — dois túneis.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0204-18 --source episodes/ATIVO-D0204-18/narration_source.wav && python3 tools/build_audio.py ATIVO-D0204-18 && bash tools/render_episode.sh ATIVO-D0204-18
```
