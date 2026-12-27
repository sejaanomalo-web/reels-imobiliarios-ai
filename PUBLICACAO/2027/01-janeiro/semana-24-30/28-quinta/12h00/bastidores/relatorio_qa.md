# QA — ATIVO-D0128-12 · "E se o seu próximo cliente não falasse português?" (Esteira Editorial Diária · grade 28/01/2027 12h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-28/ATIVO-D0128-12_e_se_o_cliente_nao_falasse_portugues.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território E SE…? (hipótese e exercício autorais). · PUSH. Modelo: **Maquete 3D**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Hipótese autoral. Código Civil, art. 215, § 4º (tradutor público quando quem comparece não sabe a língua nacional e o tabelião não entende o idioma), consultado em 27/12/2026. Sem dado estatístico.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0128-12/narration_source.wav`.
- Narração 50.0 s · 145 palavras/min · ASR 0.975 (118/121). Vídeo 52.3 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): os.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T03**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.17 LUFS, TP -3.00 dBTP, LRA 3.40; narração -17.08 · trilha -36.19 · efeitos -40.21 LUFS; 19 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 52.35 s (timeline 52.33 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.18 LUFS
OK   True peak ≤ -1 dBTP → -2.93 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 16.29, "duration": 52.35, "video_bitrate_kbps": 2228, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_031.png: luminância média 45 (≤ 45) / rodapé 2 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 60.3% de quadros parados, maior trecho parado 1.6 s, movimento médio 1.12.

## Cenas
1. Gancho — E se o seu próximo cliente não falasse português? Nenhuma palavra.
2. Take 01 — as frases que não traduzem.
3. Take 02 — número, planta e mapa.
4. Virada — serve para quem fala português.
5. Take 03 — o cartão em três faixas e o tradutor na escritura.
6. Desfecho — todo mundo entende.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0128-12 --source episodes/ATIVO-D0128-12/narration_source.wav && python3 tools/build_audio.py ATIVO-D0128-12 && bash tools/render_episode.sh ATIVO-D0128-12
```
