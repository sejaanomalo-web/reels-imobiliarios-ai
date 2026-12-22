# QA — ATIVO-D1228-15 · "O desfile das três" (Esteira Editorial Diária · grade 28/12/2026 15h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-28/ATIVO-D1228-15_o_desfile_das_tres.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território FORA DA BOLHA (a pergunta do 'desfile das três' nos parques da Disney; Theme Park Insider e MousePlanet) · PUSH. Modelo: **Pictograma cinematográfico**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Theme Park Insider, '50 Years of Walt Disney World: What Time Is the Parade?' (2021: a pergunta como piada antiga entre cast members; a pessoa quer saber quando o desfile passa onde está); MousePlanet, 'What time is the 3:00 parade?'. Sem uso de marca ou personagem: parque desenhado genérico.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D1228-15/narration_source.wav`.
- Narração 42.2 s · 181 palavras/min · ASR 0.992 (126/127). Vídeo 44.5 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T05**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.10 LUFS, TP -2.96 dBTP, LRA 3.60; narração -18.77 · trilha -36.81 · efeitos -39.08 LUFS; 25 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 44.50 s (timeline 44.50 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.12 LUFS
OK   True peak ≤ -1 dBTP → -2.69 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 14.76, "duration": 44.5, "video_bitrate_kbps": 2391, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folha revisada 2×: pílulas e rótulo SAÍDA cobriam a legenda; subidos.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 50.7% de quadros parados, maior trecho parado 1.0 s, movimento médio 1.1.

## Cenas
1. Gancho — A QUE HORAS É O DESFILE DAS 3? visitante e bolha.
2. Relógio 3:00 SAI; o carro percorre a rua até 3:20 PASSA AQUI.
3. RESPOSTA CERTA QUE NÃO AJUDA.
4. NO IMÓVEL É IGUAL: É SILENCIOSO? (trabalhar de casa) e PERTO DA ESCOLA? (filho sozinho).
5. O QUE TE PREOCUPA NISSO? em verde.
6. Fecho: a pergunta que ele quis fazer; CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1228-15 --source episodes/ATIVO-D1228-15/narration_source.wav && python3 tools/build_audio.py ATIVO-D1228-15 && bash tools/render_episode.sh ATIVO-D1228-15
```
