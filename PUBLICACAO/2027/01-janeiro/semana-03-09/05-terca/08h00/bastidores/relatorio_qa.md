# QA — ATIVO-D0105-08 · "A entrada que paga imposto" (Esteira Editorial Diária · grade 05/01/2027 08h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-05/ATIVO-D0105-08_a_entrada_que_paga_imposto.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território AGORA (Lei 15.588/2026: 5% sobre o rendimento da LCI emitida a partir de 1º/01/2027). Datas e valores ilustrativos. · PUSH. Modelo: **Planta técnica**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Lei 15.588, de 15 de dezembro de 2026, artigos 36 a 38 e 40 (retenção de 5%, títulos antigos e início em 1º de janeiro de 2027), lida em resumo da MeuIR, da Warren e do registro no Diário Oficial citado por elas; o texto no site do Planalto não abriu nesta sessão.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0105-08/narration_source.wav`.
- Narração 49.7 s · 187 palavras/min · ASR 0.981 (151/155). Vídeo 52.0 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): era, primeiro.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T01**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.05 LUFS, TP -3.00 dBTP, LRA 2.50; narração -16.97 · trilha -37.22 · efeitos -40.04 LUFS; 20 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 52.01 s (timeline 52.00 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.07 LUFS
OK   True peak ≤ -1 dBTP → -2.95 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 25.57, "duration": 52.01, "video_bitrate_kbps": 3671, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folha de quadros conferida em 29/12.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 17.3% de quadros parados, maior trecho parado 1.6 s, movimento médio 1.96.

## Cenas
1. Gancho — a entrada com a mordida do imposto.
2. Take 01 — LCI antiga isenta, LCI nova com 5% do rendimento.
3. Take 02 — R$ 1.000 de rendimento, R$ 50 de imposto.
4. Virada — o risco é a data em que o dinheiro sai.
5. Take 03 — casa em março, entrada em agosto; duas perguntas, prazo na proposta e banco.
6. Desfecho — o imposto leva um pedaço, o prazo errado leva a casa.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0105-08 --source episodes/ATIVO-D0105-08/narration_source.wav && python3 tools/build_audio.py ATIVO-D0105-08 && bash tools/render_episode.sh ATIVO-D0105-08
```
