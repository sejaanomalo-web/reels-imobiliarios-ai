# QA — ATIVO-D1222-08 · "A casa que não existe no papel" (Esteira Editorial Diária · grade 22/12/2026 08h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-22/ATIVO-D1222-08_a_casa_que_nao_existe_no_papel.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território E SE…? (pesquisa da Skill Mestre) · PUSH. Modelo: **Planta técnica**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Caixa (página de financiamento de construção): habite-se e averbação da construção na matrícula são exigidos para concluir a operação. Reportagens (Correio Braziliense) e guias (Santander, QuintoAndar): sem averbação o imóvel costuma ser recusado para financiamento, e área divergente pode bloquear o crédito até a averbação da ampliação. A fala diz 'pode travar' (não afirma recusa automática) e não cita custos nem prazos.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D1222-08/narration_source.wav`.
- Narração 38.4 s · 177 palavras/min · ASR 0.987 (112/113). Vídeo 40.7 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): financiamento.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T04**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.00 LUFS, TP -1.94 dBTP, LRA 3.10; narração -19.59 · trilha -36.91 · efeitos -40.65 LUFS; 23 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 40.70 s (timeline 40.70 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.01 LUFS
OK   True peak ≤ -1 dBTP → -1.80 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 24.04, "duration": 40.7, "video_bitrate_kbps": 4462, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; sem correção necessária.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 16.3% de quadros parados, maior trecho parado 1.9 s, movimento médio 2.71.

## Cenas
1. Gancho — A CASA EXISTE?: o lote com a casa construída (NO TERRENO) e a folha da matrícula (NO PAPEL), onde a casa é só um tracejado que some.
2. NO PAPEL, SÓ O TERRENO — o terreno acende na matrícula; chamada NÃO AVERBADA; CARTÓRIO.
3. O BANCO OLHA O REGISTRO — a rota vai da matrícula à ANÁLISE DO BANCO e ao FINANCIAMENTO; em 'travar', X vermelho; NO MEIO DA NEGOCIAÇÃO.
4. O PROBLEMA APARECE NO BANCO — a casa acende (NA VISITA: TUDO CERTO) e a câmera desce ao banco.
5. ANTES DE ANUNCIAR — mergulho na matrícula: ATUALIZADA; O IMÓVEL × O PAPEL; CONSTRUÇÃO AVERBADA? e ÁREA = CONSTRUÍDO? acendem.
6. NO TERRENO E NO PAPEL — as duas casas em verde.
7. Fecho — CtaPlanta: projeto SEU SISTEMA, campo SISTEMA e logo.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1222-08 --source episodes/ATIVO-D1222-08/narration_source.wav && python3 tools/build_audio.py ATIVO-D1222-08 && bash tools/render_episode.sh ATIVO-D1222-08
```
