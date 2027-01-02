# QA — ATIVO-D0305-10 · "Setenta para ela, trinta para ele" (Esteira Editorial Diária · grade 05/03/2027 10h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-03-05/ATIVO-D0305-10_setenta_para_ela.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território CORRETOR NA VIDA REAL (cena ilustrativa, sem dado estatístico). · PULL. Modelo: **Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Código Civil, artigo 1.315, parágrafo único: presumem-se iguais as partes dos condôminos; QuintoAndar, guia sobre compra de imóvel por namorados.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0305-10/narration_source.wav`.
- Narração 53.7 s · 162 palavras/min · ASR 0.986 (144/145). Vídeo 56.0 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T05**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.27 LUFS, TP -2.98 dBTP, LRA 2.80; narração -19.22 · trilha -38.15 · efeitos -40.27 LUFS; 21 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 56.04 s (timeline 56.03 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.28 LUFS
OK   True peak ≤ -1 dBTP → -2.90 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 25.16, "duration": 56.04, "video_bitrate_kbps": 3330, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_052.png: luminância média 48 (≤ 45) / rodapé 4 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 16.5% de quadros parados, maior trecho parado 0.9 s, movimento médio 3.07.

## Cenas
1. Gancho — Ela pagou setenta por cento do apartamento. E, no papel, ficou metade para cada um.
2. Take 01 — namorados que juntaram dinheiro.
3. Take 02 — sem porcentagem, partes iguais.
4. Virada — a conta aparece na saída.
5. Take 03 — três perguntas, cartório e comprovantes.
6. Desfecho — escrever a divisão.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0305-10 --source episodes/ATIVO-D0305-10/narration_source.wav && python3 tools/build_audio.py ATIVO-D0305-10 && bash tools/render_episode.sh ATIVO-D0305-10
```
