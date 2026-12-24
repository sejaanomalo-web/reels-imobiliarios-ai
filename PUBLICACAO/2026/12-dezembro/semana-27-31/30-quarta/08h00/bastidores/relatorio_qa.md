# QA — ATIVO-D1230-08 · "O número da manchete não é o do contrato" (Esteira Editorial Diária · grade 30/12/2026 08h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-30/ATIVO-D1230-08_o_numero_da_manchete.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território AGORA (IPCA-15 de dezembro/2026, IBGE, 23/12/2026; IGP-M de novembro/2026, FGV) · PUSH. Modelo: **Planta técnica**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- IBGE, Agência de Notícias ('Prévia da inflação foi de 0,67% em dezembro', 23/12/2026) e SIDRA, tabela 7062 (IPCA-15 de dezembro/2026: 0,67% no mês; 5,08% em 12 meses), consultados em 23/12/2026. IGP-M de novembro/2026: 6,26% em 12 meses (FGV, divulgado em 27/11/2026; Jornal do Comércio; série 189 do Banco Central). O IGP-M de dezembro sai em 29/12/2026, por isso a fala diz 'até novembro'. Lei 10.192/2001, art. 2º, §1º: periodicidade de reajuste inferior a um ano é nula. A fala não diz que o IPCA-15 é usado em contratos nem que todo contrato usa IGP-M.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D1230-08/narration_source.wav`.
- Narração 41.5 s · 182 palavras/min · ASR 0.984 (123/126). Vídeo 43.8 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): IGP, M, zero.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T01**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.13 LUFS, TP -2.94 dBTP, LRA 2.50; narração -18.67 · trilha -37.74 · efeitos -40.14 LUFS; 24 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 43.82 s (timeline 43.80 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.15 LUFS
OK   True peak ≤ -1 dBTP → -2.06 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 23.31, "duration": 43.82, "video_bitrate_kbps": 3995, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; números conferidos na fonte (SIDRA 7062: 0,67% e 5,08%); contrato e datas marcados como ilustrativos; prédios separados na folha 4.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 14.2% de quadros parados, maior trecho parado 1.6 s, movimento médio 2.29.

## Cenas
1. Gancho — a régua para em 5,08%; não use no aluguel.
2. O índice pode ser outro: IGP-M, 6,26% até novembro.
3. O mês é o do contrato; virar o ano não reajusta.
4. Virada — o país inteiro × um apartamento.
5. Três dados: índice, mês, último reajuste.
6. Desfecho — primeiro a cláusula, depois a conta.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1230-08 --source episodes/ATIVO-D1230-08/narration_source.wav && python3 tools/build_audio.py ATIVO-D1230-08 && bash tools/render_episode.sh ATIVO-D1230-08
```
