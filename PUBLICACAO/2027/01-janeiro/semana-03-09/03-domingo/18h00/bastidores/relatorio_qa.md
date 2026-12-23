# QA — ATIVO-D0103-18 · "O mapa que endireitou" (Esteira Editorial Diária · grade 03/01/2027 18h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-03/ATIVO-D0103-18_o_mapa_que_endireitou.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território HISTÓRIA QUE ENSINA (Wikipedia, Harry Beck; rede inventada) · PULL. Modelo: **Planta técnica**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Wikipedia ('Harry Beck': mapa diagramático criado em 1931, recusado, edição de bolso em janeiro de 1933, popular de imediato); consultada em 23/12/2026. Mapa do vídeo é ilustrativo e não reproduz o desenho nem as cores da rede. Ordem das etapas da compra varia conforme o caso.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0103-18/narration_source.wav`.
- Narração 45.4 s · 161 palavras/min · ASR 0.992 (121/122). Vídeo 47.7 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): Desenhe.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T02**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -14.99 LUFS, TP -2.95 dBTP, LRA 3.60; narração -18.36 · trilha -36.49 · efeitos -40.41 LUFS; 21 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 47.70 s (timeline 47.70 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.00 LUFS
OK   True peak ≤ -1 dBTP → -2.63 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 29.97, "duration": 47.7, "video_bitrate_kbps": 4764, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; rótulo da primeira estação encostava na moldura.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 11.6% de quadros parados, maior trecho parado 1.6 s, movimento médio 2.75.

## Cenas
1. Gancho — o mapa melhora tirando informação.
2. Antes: por cima das ruas, centro amontoado.
3. 1931: só retas e ângulos.
4. RECUSADO; IMPRESSO em 1933.
5. Virada — onde está e o que vem depois.
6. A linha da compra: seis estações.
7. VOCÊ ESTÁ AQUI anda a cada avanço.
8. Desfecho — próxima: registro.
9. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0103-18 --source episodes/ATIVO-D0103-18/narration_source.wav && python3 tools/build_audio.py ATIVO-D0103-18 && bash tools/render_episode.sh ATIVO-D0103-18
```
