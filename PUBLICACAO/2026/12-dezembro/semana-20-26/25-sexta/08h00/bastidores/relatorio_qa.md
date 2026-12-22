# QA — ATIVO-D1225-08 · "O IPTU que vira o ano" (Esteira Editorial Diária · grade 25/12/2026 08h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-25/ATIVO-D1225-08_o_iptu_que_vira_o_ano.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território AGORA (reajustes do IPTU 2027 anunciados entre 17 e 21/12/2026) · PUSH. Modelo: **Pictograma cinematográfico**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Anúncios de reajuste do IPTU 2027 entre 17 e 21/12/2026: Guarujá (BS9, 17/12, 4,49%), Ribeirão Pires (Diário de Ribeirão Pires, 18/12, 3,59%), região de Maringá (Maringá Post, 21/12, 4,29% a 4,82%), Aracaju (prefeitura, 4,47%), Ribeirão Preto (4,63%, 1º vencimento 11/1/2027). Fato gerador em 1º de janeiro: regra das leis municipais na maioria das cidades (a fala diz 'na maioria das cidades'). Débito de imposto sobre o imóvel acompanha o imóvel (CTN, art. 130). Valores e datas variam por cidade; não citar percentual na fala.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D1225-08/narration_source.wav`.
- Narração 44.8 s · 190 palavras/min · ASR 0.942 (129/142). Vídeo 47.1 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): dois, mil, primeiro, sete, vinte.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T04**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.14 LUFS, TP -2.98 dBTP, LRA 3.80; narração -19.46 · trilha -37.48 · efeitos -39.14 LUFS; 26 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 47.10 s (timeline 47.10 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.16 LUFS
OK   True peak ≤ -1 dBTP → -2.75 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 17.0, "duration": 47.1, "video_bitrate_kbps": 2625, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folha revisada; ajuste: pílula do reajuste baixada para y=1150 e pilha DÍVIDA reposicionada para não cobrir o carnê.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 45.5% de quadros parados, maior trecho parado 1.0 s, movimento médio 1.13.

## Cenas
1. Gancho — O IPTU DE 2027 / NO COLO ERRADO: folhinha 31 DEZ → 1 JAN, carnê IPTU 2027 entre vendedor e comprador.
2. NA MAIORIA DAS CIDADES / VALE 1º DE JANEIRO: pílula REAJUSTE ANUNCIADO · VARIA POR CIDADE.
3. ESCRITURA EM FEVEREIRO / A DÍVIDA SEGUE O IMÓVEL: linha 1/JAN → FEV, carnê do vendedor, pilha DÍVIDA desliza ao comprador.
4. QUEM PAGA? / ANTES DA ESCRITURA.
5. ESCREVA NO CONTRATO: cláusula com 3 linhas (quem paga, divisão pelos meses, cota única).
6. O CARNÊ CHEGA EM JANEIRO / A COMBINAÇÃO, ANTES: pílula COMBINADO ANTES.
7. Fecho — CtaNoir: campo SISTEMA e logo.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1225-08 --source episodes/ATIVO-D1225-08/narration_source.wav && python3 tools/build_audio.py ATIVO-D1225-08 && bash tools/render_episode.sh ATIVO-D1225-08
```
