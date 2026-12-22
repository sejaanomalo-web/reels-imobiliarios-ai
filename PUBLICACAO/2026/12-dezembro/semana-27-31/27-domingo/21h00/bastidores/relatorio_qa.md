# QA — ATIVO-D1227-21 · "A venda que você perdeu" (Esteira Editorial Diária · grade 27/12/2026 21h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-27/ATIVO-D1227-21_a_venda_que_voce_perdeu.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território IDEIA QUE MUDA O JOGO (a venda perdida: parabéns sem cobrança e o aniversário da compra) · PULL. Modelo: **Pictograma cinematográfico**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Prática de relacionamento; sem estatística; situação ilustrativa.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D1227-21/narration_source.wav`.
- Narração 35.3 s · 168 palavras/min · ASR 0.990 (98/99). Vídeo 37.6 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): esse.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T05**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.00 LUFS, TP -2.98 dBTP, LRA 3.50; narração -19.38 · trilha -36.63 · efeitos -38.98 LUFS; 23 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 37.61 s (timeline 37.60 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.03 LUFS
OK   True peak ≤ -1 dBTP → -2.84 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 12.73, "duration": 37.61, "video_bitrate_kbps": 2446, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folha revisada 2×; pílulas EXPLICA/RESPONDE/CUIDA alternadas (se sobrepunham), celular centralizado com as bolhas dentro (cortavam na borda), calendário centralizado.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 53.1% de quadros parados, maior trecho parado 1.2 s, movimento médio 1.08.

## Cenas
1. Gancho — COMPROU COM OUTRO. E AINDA É SEU CONTATO.
2. QUASE TODO CORRETOR SOME: o fio de luz se apaga.
3. ELE VIU COMO VOCÊ TRABALHA: explica, responde, cuida.
4. NÃO COMPROU O IMÓVEL, COMPROU O SEU JEITO.
5. MANDE PARABÉNS SEM COBRANÇA; ANOTE A DATA; 1 ANO DE CASA.
6. A VENDA ACABA, A RELAÇÃO NÃO + fecho SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1227-21 --source episodes/ATIVO-D1227-21/narration_source.wav && python3 tools/build_audio.py ATIVO-D1227-21 && bash tools/render_episode.sh ATIVO-D1227-21
```
