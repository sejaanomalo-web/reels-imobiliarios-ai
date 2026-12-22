# QA — ATIVO-D1225-15 · "A capa do filme" (Esteira Editorial Diária · grade 25/12/2026 15h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-25/ATIVO-D1225-15_a_capa_do_filme.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território FORA DA BOLHA (Netflix, personalização de capas, TechBlog 2017) · PULL. Modelo: **Pictograma cinematográfico**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Netflix TechBlog, 'Artwork Personalization at Netflix' (Chandrashekar, Amat, Basilico, Jebara, 7/12/2017): exemplo de Gênio Indomável (romance → Matt Damon e Minnie Driver; comédia → Robin Williams); repercutido por Dezeen (20/12/2017). Sem logotipo nem imagem do filme na tela (cartaz desenhado genérico).

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D1225-15/narration_source.wav`.
- Narração 39.6 s · 179 palavras/min · ASR 0.987 (116/118). Vídeo 42.0 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): que.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T05**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -14.99 LUFS, TP -2.95 dBTP, LRA 2.40; narração -17.95 · trilha -37.02 · efeitos -39.14 LUFS; 26 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 41.98 s (timeline 41.97 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.00 LUFS
OK   True peak ≤ -1 dBTP → -2.50 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 15.57, "duration": 41.98, "video_bitrate_kbps": 2705, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folha revisada; ajuste: celulares alargados (w 280) para o texto não vazar da tela.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 39.1% de quadros parados, maior trecho parado 1.1 s, movimento médio 1.29.

## Cenas
1. Gancho — O MESMO FILME / CAPAS DIFERENTES: duas telas com o mesmo cartaz genérico.
2. GÊNIO INDOMÁVEL / UMA CAPA PARA CADA UM: ROMANCE: O CASAL × COMÉDIA: ROBIN WILLIAMS.
3. A PRIMEIRA IMAGEM / DECIDE O CLIQUE.
4. O MESMO IMÓVEL / OUTRA PRIMEIRA FOTO: casa → três celulares.
5. A PRIMEIRA FOTO PELO CRITÉRIO DELE: FAMÍLIA (quartos, quintal), HOME OFFICE (escritório, luz), INVESTIDOR (localização).
6. A FOTO CERTA ABRE A CONVERSA; MESMA FOTO em vermelho sai.
7. Fecho — CtaNoir: campo SISTEMA e logo.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1225-15 --source episodes/ATIVO-D1225-15/narration_source.wav && python3 tools/build_audio.py ATIVO-D1225-15 && bash tools/render_episode.sh ATIVO-D1225-15
```
