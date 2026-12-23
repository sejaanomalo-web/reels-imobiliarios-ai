# QA — ATIVO-D0102-18 · "A roda de Florence" (Esteira Editorial Diária · grade 02/01/2027 18h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-02/ATIVO-D0102-18_a_roda_de_florence.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território HISTÓRIA QUE ENSINA (Wikipedia, McGill, History of Information; proporções ilustrativas) · PULL. Modelo: **Pictograma cinematográfico**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Wikipedia ('Florence Nightingale': diagrama de 1858 das causas de mortalidade no exército); McGill Office for Science and Society; History of Information (diagramas publicados em 1858 e enviados à rainha Vitória); consultados em 23/12/2026. Fatias do vídeo são ilustrativas, não os valores do diagrama.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0102-18/narration_source.wav`.
- Narração 41.6 s · 178 palavras/min · ASR 0.984 (121/123). Vídeo 43.9 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): está.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T02**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.05 LUFS, TP -2.94 dBTP, LRA 4.80; narração -19.32 · trilha -36.97 · efeitos -39.06 LUFS; 23 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 43.90 s (timeline 43.90 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.07 LUFS
OK   True peak ≤ -1 dBTP → -2.89 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 17.41, "duration": 43.9, "video_bitrate_kbps": 2911, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; pilha de tabelas cobria o título; proprietário apontava para fora; a roda fica até a fala do preço.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 38.8% de quadros parados, maior trecho parado 0.7 s, movimento médio 1.47.

## Cenas
1. Gancho — a tabela vira roda.
2. Soldados: doença × ferimento.
3. As tabelas empilham: QUEM IA LER?
4. A roda: 1 fatia = 1 mês; a parte evitável acende.
5. Até a rainha.
6. Virada — os mesmos números, agora visíveis.
7. A régua: imóveis parecidos e o do proprietário.
8. Desfecho — ele vê sozinho.
9. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0102-18 --source episodes/ATIVO-D0102-18/narration_source.wav && python3 tools/build_audio.py ATIVO-D0102-18 && bash tools/render_episode.sh ATIVO-D0102-18
```
