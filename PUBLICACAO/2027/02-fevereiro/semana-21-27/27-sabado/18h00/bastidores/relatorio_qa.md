# QA — ATIVO-D0227-18 · "A cidade que pede licença" (Esteira Editorial Diária · grade 27/02/2027 18h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-02-27/ATIVO-D0227-18_a_cidade_que_pede_licenca.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território HISTÓRIA QUE ENSINA (fontes na Parte A do roteiro). · PULL. Modelo: **Planta técnica**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Decreto 22.928 de 1933, Câmara dos Deputados; Decreto-Lei 25 de 1937, artigos 17 e 18; portal gov.br, autorização para obra em bem protegido; Estado de Minas, sobre a proteção de 1938.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0227-18/narration_source.wav`.
- Narração 53.5 s · 159 palavras/min · ASR 0.982 (139/142). Vídeo 55.8 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): Iphan, Nesta.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T04**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.28 LUFS, TP -2.99 dBTP, LRA 3.80; narração -18.99 · trilha -37.33 · efeitos -39.69 LUFS; 19 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 55.81 s (timeline 55.80 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.29 LUFS
OK   True peak ≤ -1 dBTP → -2.95 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 29.32, "duration": 55.81, "video_bitrate_kbps": 3940, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 13.6% de quadros parados, maior trecho parado 1.6 s, movimento médio 2.33.

## Cenas
1. Gancho — Nesta cidade, até para pintar a sua casa você precisa pedir licença.
2. Take 01 — a cidade inteira vira monumento.
3. Take 02 — a proteção oficial de 1938.
4. Virada — a regra pode estar na sua rua.
5. Take 03 — três lugares, três perguntas e a frase do anúncio.
6. Desfecho — pode ter regra.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0227-18 --source episodes/ATIVO-D0227-18/narration_source.wav && python3 tools/build_audio.py ATIVO-D0227-18 && bash tools/render_episode.sh ATIVO-D0227-18
```
