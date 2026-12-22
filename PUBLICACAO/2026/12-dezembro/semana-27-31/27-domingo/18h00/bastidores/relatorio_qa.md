# QA — ATIVO-D1227-18 · "A cidade de Ford" (Esteira Editorial Diária · grade 27/12/2026 18h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-27/ATIVO-D1227-18_a_cidade_de_ford.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território HISTÓRIA QUE ENSINA (Fordlândia, Pará, 1928–1945; Wikipedia/Greg Grandin/NPR) · PUSH. Modelo: **Maquete 3D**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Wikipedia (en), 'Fordlândia' (fundada em 1928 no Pará, às margens do Tapajós; 'American-style houses'; dieta imposta com arroz integral, pão integral, pêssegos em lata e aveia, citando Greg Grandin, Fordlandia, 2009; álcool proibido inclusive dentro das casas; revolta 'Quebra-Panelas' no refeitório em dezembro de 1930; venda ao governo brasileiro em 1945 com prejuízo de mais de US$ 20 milhões; 'Not one drop of latex... ever made it into a Ford car', NPR 2009). Olhar Digital e Suno sobre o Quebra-Panelas.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D1227-18/narration_source.wav`.
- Narração 57.9 s · 144 palavras/min · ASR 0.941 (128/139). Vídeo 60.2 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): Fordlândia, contra, ela, horas, mil, novecentos, oito, revoltaram, vinte.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T02**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.19 LUFS, TP -2.92 dBTP, LRA 3.50; narração -19.23 · trilha -36.36 · efeitos -40.82 LUFS; 26 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 60.24 s (timeline 60.23 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.21 LUFS
OK   True peak ≤ -1 dBTP → -2.63 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 48.14, "duration": 60.24, "video_bitrate_kbps": 6131, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folha revisada 2×; floresta rebaixada (invadia a área do título), refeitório menor, placa do cardápio dividida em duas, placas de abertura baixadas.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_053.png: luminância média 56 (≤ 45) / rodapé 13 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 42.1% de quadros parados, maior trecho parado 1.8 s, movimento médio 1.88.

## Cenas
1. Gancho — UMA CIDADE DE FORD NA AMAZÔNIA: floresta e rio.
2. PARÁ · 1928: casas no estilo americano, golfe e cinema.
3. AS REGRAS: arroz integral, aveia, pêssego em lata; bebida proibida até em casa.
4. O FIM: 1930 Quebra-Panelas; 1945 vendida com prejuízo, a floresta toma a cidade.
5. A LIÇÃO: não perguntou como viviam.
6. O MÉTODO: pergunte da rotina (quem mora, horários, fim de semana).
7. CABE NA VIDA DO CLIENTE + fecho SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1227-18 --source episodes/ATIVO-D1227-18/narration_source.wav && python3 tools/build_audio.py ATIVO-D1227-18 && bash tools/render_episode.sh ATIVO-D1227-18
```
