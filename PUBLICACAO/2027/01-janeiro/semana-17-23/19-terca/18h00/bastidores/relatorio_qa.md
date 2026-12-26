# QA — ATIVO-D0119-18 · "O conhaque no topo da escada" (Esteira Editorial Diária · grade 19/01/2027 18h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-19/ATIVO-D0119-18_o_conhaque_no_topo_da_escada.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território HISTÓRIA QUE ENSINA (fontes: London Walks, Londonist e The Vintage News). · PULL. Modelo: **Maquete 3D**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- London Walks (16/11/1898), Londonist e The Vintage News, consultados por busca em 26/12/2026: esteira inclinada de couro na Harrods, com conhaque e sais oferecidos no topo.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0119-18/narration_source.wav`.
- Narração 40.7 s · 171 palavras/min · ASR 0.996 (115/116). Vídeo 43.0 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T04**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.15 LUFS, TP -2.95 dBTP, LRA 3.70; narração -19.23 · trilha -36.64 · efeitos -40.14 LUFS; 17 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 43.01 s (timeline 43.00 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.17 LUFS
OK   True peak ≤ -1 dBTP → -2.72 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 17.47, "duration": 43.01, "video_bitrate_kbps": 2987, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_031.png: luminância média 46 (≤ 45) / rodapé 3 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 30.3% de quadros parados, maior trecho parado 1.8 s, movimento médio 2.27.

## Cenas
1. Gancho — em 1898, conhaque para quem subia a escada.
2. A esteira rolante da Harrods, em Londres.
3. As pessoas chegavam tremendo e havia funcionários no topo.
4. Virada — a ajuda era necessária na chegada.
5. Hoje: o medo depois de assinar e a ligação do mesmo dia.
6. Desfecho — alguém no topo.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0119-18 --source episodes/ATIVO-D0119-18/narration_source.wav && python3 tools/build_audio.py ATIVO-D0119-18 && bash tools/render_episode.sh ATIVO-D0119-18
```
