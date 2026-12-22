# QA — ATIVO-D1226-08 · "O cliente que ficou de fora" (Esteira Editorial Diária · grade 26/12/2026 08h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-26/ATIVO-D1226-08_o_cliente_que_ficou_de_fora.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território AGORA (Conselho Curador do FGTS, 17/12/2026: teto MCMV 275→290 mil; Classe Média juros 10→9%) · PUSH. Modelo: **Maquete 3D**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Ministério do Trabalho e Emprego (gov.br, dez/2026): 'Conselho Curador do FGTS aprova redução de juros e ampliação dos limites de financiamento do Minha Casa, Minha Vida' (reunião extraordinária de 17/12/2026; teto médio +7%, máximo R$ 290 mil; grandes metrópoles 275→290 mil; Classe Média 10%→9% para renda até R$ 11,6 mil); repercussão em SBT News, O Cafezinho (18/12), MixVale (19 e 22/12). Data de vigência não confirmada nas fontes: a fala manda confirmar na Caixa.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D1226-08/narration_source.wav`.
- Narração 40.8 s · 191 palavras/min · ASR 0.900 (112/130). Vídeo 43.1 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): cento, cinco, dez, dois, duzentos, nove, noventa, onze, seiscentos, setenta, um.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T05**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.01 LUFS, TP -2.96 dBTP, LRA 2.70; narração -19.02 · trilha -38.00 · efeitos -40.72 LUFS; 24 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 43.12 s (timeline 43.10 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.03 LUFS
OK   True peak ≤ -1 dBTP → -2.60 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 28.71, "duration": 43.12, "video_bitrate_kbps": 5065, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folha revisada 2×; ajustes: placa CLASSE MÉDIA/JUROS baixada para a frente das casas (encostava no título), coluna de parcela recuada para trás da fileira, placa FAIXAS movida para a direita (cobria TETO).
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_021.png: luminância média 45 (≤ 45) / rodapé 4 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 25.6% de quadros parados, maior trecho parado 1.6 s, movimento médio 3.24.

## Cenas
1. Gancho — FICOU DE FORA POR ALGUNS MIL: fileira de casas, barreira verde.
2. O TETO SUBIU: barreira desliza de 275 para 290 mil; FAIXAS 1 E 2 · MAIORES CIDADES.
3. CLASSE MÉDIA: DE 10% PARA 9%: coluna da parcela encolhe e acende.
4. A REGRA MUDOU. A LISTA TAMBÉM: os clientes descartados viram de frente.
5. REFAÇA A SIMULAÇÃO: VALOR · PARCELA, CONFIRME NA CAIXA.
6. A PRIMEIRA VENDA DE JANEIRO + fecho SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1226-08 --source episodes/ATIVO-D1226-08/narration_source.wav && python3 tools/build_audio.py ATIVO-D1226-08 && bash tools/render_episode.sh ATIVO-D1226-08
```
