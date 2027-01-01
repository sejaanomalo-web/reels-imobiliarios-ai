# QA — ATIVO-D0301-10 · "Alugo agora, compro depois" (Esteira Editorial Diária · grade 01/03/2027 10h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-03-01/ATIVO-D0301-10_alugo_agora_compro_depois.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território CORRETOR NA VIDA REAL (cena ilustrativa, sem dado estatístico). · PULL. Modelo: **Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Creci da Paraíba, modelo de locação com opção de compra; Jus.com.br, artigo sobre aluguel com intenção de compra; Migalhas, sobre levar a locação ao registro de imóveis.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0301-10/narration_source.wav`.
- Narração 46.0 s · 173 palavras/min · ASR 0.985 (131/133). Vídeo 48.3 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): ler.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T05**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.20 LUFS, TP -2.99 dBTP, LRA 3.00; narração -18.28 · trilha -37.82 · efeitos -40.06 LUFS; 22 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 48.34 s (timeline 48.33 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.22 LUFS
OK   True peak ≤ -1 dBTP → -2.94 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 22.06, "duration": 48.34, "video_bitrate_kbps": 3389, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_045.png: luminância média 47 (≤ 45) / rodapé 4 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 17.0% de quadros parados, maior trecho parado 0.6 s, movimento médio 3.54.

## Cenas
1. Gancho — O cliente amou o apartamento. E falou: posso alugar agora, e comprar depois?
2. Take 01 — todos disseram sim e ninguém escreveu.
3. Take 02 — o preço subiu e o aluguel não contou.
4. Virada — cada um lembrava de uma conversa.
5. Take 03 — as quatro linhas do contrato.
6. Desfecho — onde a briga começa.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0301-10 --source episodes/ATIVO-D0301-10/narration_source.wav && python3 tools/build_audio.py ATIVO-D0301-10 && bash tools/render_episode.sh ATIVO-D0301-10
```
