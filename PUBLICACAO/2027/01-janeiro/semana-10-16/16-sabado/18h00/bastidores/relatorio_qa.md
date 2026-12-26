# QA — ATIVO-D0116-18 · "Quatrocentos mil do quê?" (Esteira Editorial Diária · grade 16/01/2027 18h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-16/ATIVO-D0116-18_quatrocentos_mil_do_que.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território HISTÓRIA QUE ENSINA — fonte: Wikipedia, Mars Climate Orbiter. Planeta, sonda e valores ilustrativos, fora de escala; sem logo de terceiros. · PULL. Modelo: **Maquete 3D**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Wikipedia, Mars Climate Orbiter, lida em 26/12/2026: contato perdido em 23/09/1999; software em libra-força-segundo contra newton-segundo; altitude planejada 226 km e trajetória calculada depois em 57 km.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0116-18/narration_source.wav`.
- Narração 40.6 s · 177 palavras/min · ASR 0.988 (119/120). Vídeo 42.9 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): Seu.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T04**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.13 LUFS, TP -2.98 dBTP, LRA 4.00; narração -19.37 · trilha -36.35 · efeitos -40.43 LUFS; 20 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 42.94 s (timeline 42.93 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.15 LUFS
OK   True peak ≤ -1 dBTP → -2.93 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 20.7, "duration": 42.94, "video_bitrate_kbps": 3594, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; placas separadas do título; mesas dentro do quadro; número 57 legível no bloco.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_034.png: luminância média 45 (≤ 45) / rodapé 2 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 43.0% de quadros parados, maior trecho parado 1.6 s, movimento médio 1.64.

## Cenas
1. Gancho — a sonda perdida por uma unidade de medida.
2. Duas equipes, duas unidades.
3. Plano de 226 km, conta de 57 km, silêncio.
4. Virada — o número estava lá, faltava dizer do quê.
5. Até 400 mil: só o imóvel ou com imposto, cartório e reforma?
6. Desfecho — número explicado chega.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0116-18 --source episodes/ATIVO-D0116-18/narration_source.wav && python3 tools/build_audio.py ATIVO-D0116-18 && bash tools/render_episode.sh ATIVO-D0116-18
```
