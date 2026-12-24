# QA — ATIVO-D0109-15 · "A ponte que foi parar no deserto" (Esteira Editorial Diária · grade 09/01/2027 15h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-09/ATIVO-D0109-15_a_ponte_no_deserto.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território HISTÓRIA QUE ENSINA (fato histórico: Wikipedia e History.com, London Bridge em Lake Havasu City) · PULL. Modelo: **Maquete 3D**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Wikipedia (London Bridge, Lake Havasu City; Lake Havasu City, Arizona) e History.com (How London Bridge Ended Up in Arizona), lidos em 23/12/2026: compra em 1968 por US$ 2,46 milhões, pedras numeradas, reinauguração em outubro de 1971, vendas de terrenos melhores depois da ponte. Ressalva: foram as pedras de fora, montadas sobre estrutura nova de concreto.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0109-15/narration_source.wav`.
- Narração 50.0 s · 169 palavras/min · ASR 0.976 (140/141). Vídeo 52.4 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): 1968.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T03**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.19 LUFS, TP -2.98 dBTP, LRA 2.40; narração -19.52 · trilha -36.95 · efeitos -40.56 LUFS; 20 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 52.37 s (timeline 52.37 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.21 LUFS
OK   True peak ≤ -1 dBTP → -2.87 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 21.4, "duration": 52.37, "video_bitrate_kbps": 3007, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; arcos da ponte pouco legíveis (ganharam aduelas); cachoeira estreita; vara do pescador cruzando o corretor.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_030.png: luminância média 45 (≤ 45) / rodapé 1 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 51.1% de quadros parados, maior trecho parado 1.6 s, movimento médio 1.65.

## Cenas
1. Gancho — a ponte de Londres perde as pedras.
2. Deserto: lotes à venda e nenhum comprador.
3. Pedras numeradas chegam e a ponte se remonta.
4. Quem vem ver a ponte passeia pelos lotes.
5. Virada — por um lote ninguém viaja; pela ponte, sim.
6. Imóvel longe: comece pela cachoeira, feira e rio.
7. Visita junto com o passeio.
8. Desfecho — primeiro o lugar, depois o preço.
9. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0109-15 --source episodes/ATIVO-D0109-15/narration_source.wav && python3 tools/build_audio.py ATIVO-D0109-15 && bash tools/render_episode.sh ATIVO-D0109-15
```
