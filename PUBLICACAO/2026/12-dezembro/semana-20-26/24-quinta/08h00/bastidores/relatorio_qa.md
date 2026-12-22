# QA — ATIVO-D1224-08 · "O banco fecha às onze" (Esteira Editorial Diária · grade 24/12/2026 08h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-24/ATIVO-D1224-08_o_banco_fecha_as_onze.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território AGORA (FEBRABAN, calendário de fim de ano 2026) · PUSH. Modelo: **Pictograma cinematográfico**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- FEBRABAN, calendário de fim de ano 2026 (repercutido por InfoMoney, Jornal da Fronteira, Mix Vale em 11/12/2026): 24/12 atendimento das 9h às 11h no horário de Brasília (8h às 10h onde há fuso); 25/12 e 31/12 sem expediente nem compensação; 30/12 último dia com expediente normal e compensações; retorno em 4/1/2027; Pix 24 h. A fala diz 'só por duas horas', verdadeiro em todos os fusos.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D1224-08/narration_source.wav`.
- Narração 46.6 s · 163 palavras/min · ASR 0.960 (121/127). Vídeo 49.0 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): fecham, trinta, um.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T04**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -14.97 LUFS, TP -1.98 dBTP, LRA 3.10; narração -19.25 · trilha -37.13 · efeitos -39.25 LUFS; 25 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 48.98 s (timeline 48.97 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -14.99 LUFS
OK   True peak ≤ -1 dBTP → -1.79 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 17.02, "duration": 48.98, "video_bitrate_kbps": 2518, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folha revisada sem ajustes; fato de horário corrigido antes da produção: 9h às 11h só no horário de Brasília.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 54.2% de quadros parados, maior trecho parado 1.4 s, movimento médio 1.03.

## Cenas
1. Gancho — VÉSPERA DE NATAL / BANCO SÓ 2 HORAS: fachada da agência, relógio que anda de 9h a 11h.
2. 25 E 31 FECHADOS / 30/12: ÚLTIMO DIA: a porta de aço baixa; régua 24–31 com 25 e 31 riscados e 30 aceso (ÚLTIMA COMPENSAÇÃO).
3. O SEU NEGÓCIO PODE IR PARA JANEIRO: sinal, guia do imposto e assinatura na agência escorregam para JANEIRO.
4. O PIX FUNCIONA / O RESTO ESPERA: 24 H × DIA ÚTIL.
5. HOJE MESMO — MARQUE, ANTECIPE, AVISE: a lista NEGÓCIOS EM ANDAMENTO marcada; AVISO ENVIADO.
6. O CLIENTE LEMBRA DE QUEM AVISOU ANTES: halo verde.
7. Fecho — CtaNoir: campo SISTEMA e logo.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1224-08 --source episodes/ATIVO-D1224-08/narration_source.wav && python3 tools/build_audio.py ATIVO-D1224-08 && bash tools/render_episode.sh ATIVO-D1224-08
```
