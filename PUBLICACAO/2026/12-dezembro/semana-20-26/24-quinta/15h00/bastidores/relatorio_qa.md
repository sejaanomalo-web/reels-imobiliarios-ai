# QA — ATIVO-D1224-15 · "O pit stop" (Esteira Editorial Diária · grade 24/12/2026 15h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-24/ATIVO-D1224-15_o_pit_stop.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território FORA DA BOLHA (Guinness/F1: McLaren, GP do Catar, 8/10/2023, 1,80 s) · PULL. Modelo: **Planta técnica**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Guinness World Records e Formula1.com (09/10/2023): McLaren, 1,80 s, carro de Lando Norris, GP do Catar, 8/10/2023, recorde anterior da Red Bull (1,82 s, 2019). Equipes de pit stop com cerca de 20 pessoas (Formula1.com, explicações de pit stop). A ideia de paralelizar etapas é aplicação editorial; prazos ilustrativos.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D1224-15/narration_source.wav`.
- Narração 38.6 s · 188 palavras/min · ASR 0.971 (116/121). Vídeo 40.9 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): oitenta, segundo, vinte.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T05**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.01 LUFS, TP -1.94 dBTP, LRA 2.50; narração -19.19 · trilha -36.44 · efeitos -40.01 LUFS; 25 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 40.92 s (timeline 40.90 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.03 LUFS
OK   True peak ≤ -1 dBTP → -1.81 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 23.13, "duration": 40.92, "video_bitrate_kbps": 4261, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folha revisada: a folha 2 ficava vazia por 3 s (as linhas do cronograma agora surgem na palavra 'fila').
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 14.0% de quadros parados, maior trecho parado 1.6 s, movimento médio 1.79.

## Cenas
1. Gancho — BOX · VISTA SUPERIOR: o carro, as 4 rodas e o cronômetro contando até 1,80 s.
2. SOZINHO? EM FILA?: um mecânico roda por roda, rota vermelha 1→4.
3. ~20 PESSOAS · AO MESMO TEMPO: a equipe surge, cada ponto ligado à sua tarefa; as 4 rodas acendem juntas.
4. Mergulho no cronômetro → NA VENDA, TUDO EM FILA: proposta → certidões → crédito → escritura.
5. NÃO DEPENDEM UMA DA OUTRA / AS DUAS NO MESMO DIA: certidões (vendedor) e crédito (comprador) se alinham.
6. O QUE ESPERA O QUÊ: setas verdes para a escritura; O PRAZO CAI.
7. Fecho — CtaPlanta SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1224-15 --source episodes/ATIVO-D1224-15/narration_source.wav && python3 tools/build_audio.py ATIVO-D1224-15 && bash tools/render_episode.sh ATIVO-D1224-15
```
