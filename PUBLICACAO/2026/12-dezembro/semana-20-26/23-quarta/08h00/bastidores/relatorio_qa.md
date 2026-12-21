# QA — ATIVO-D1223-08 · "O contrato na gaveta" (Esteira Editorial Diária · grade 23/12/2026 08h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-23/ATIVO-D1223-08_o_contrato_na_gaveta.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território E SE…? (pesquisa da Skill Mestre) · PUSH. Modelo: **Pictograma cinematográfico**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Código Civil, art. 1.245, caput e §1º ("Enquanto não se registrar o título translativo, o alienante continua a ser havido como dono do imóvel"). Texto da lei conferido. A fala não afirma que todo contrato de gaveta é fraude nem detalha o custo da regularização.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D1223-08/narration_source.wav`.
- Narração 42.6 s · 176 palavras/min · ASR 0.992 (124/125). Vídeo 45.0 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T04**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -14.99 LUFS, TP -1.94 dBTP, LRA 3.10; narração -18.67 · trilha -37.37 · efeitos -38.96 LUFS; 24 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 45.01 s (timeline 45.00 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.02 LUFS
OK   True peak ≤ -1 dBTP → -1.78 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 15.04, "duration": 45.01, "video_bitrate_kbps": 2411, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folha revisada: contrato e título se sobrepunham (documento descido e reduzido), selo ATUALIZADA saiu de baixo do título, figura e selo QUEM VENDEU saíram da borda direita.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 42.3% de quadros parados, maior trecho parado 1.1 s, movimento médio 1.27.

## Cenas
1. Gancho — CONTRATO ASSINADO COM FIRMA: o contrato sobe da gaveta, recebe a assinatura e o carimbo FIRMA; ? vermelho em 'dono'.
2. CONTRATO DE GAVETA: PAGOU ✓, cartório com X e SEM REGISTRO.
3. SEM REGISTRO, O DONO AINDA É QUEM VENDEU: o papel apaga e o antigo dono aparece com a chave (Código Civil, art. 1.245).
4. QUEM VENDE É O NOME NA MATRÍCULA: a matrícula com o campo PROPRIETÁRIO.
5. ANTES DA VISITA, CONFIRA O NOME: lupa no campo; ATUALIZADA.
6. NÃO BATEU? REGULARIZE ANTES: X vermelho e rota 1 · REGULARIZAR.
7. A MATRÍCULA DIZ QUEM É O DONO: o contrato apagado ao lado da matrícula em verde.
8. Fecho — CtaNoir: campo SISTEMA e logo.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1223-08 --source episodes/ATIVO-D1223-08/narration_source.wav && python3 tools/build_audio.py ATIVO-D1223-08 && bash tools/render_episode.sh ATIVO-D1223-08
```
