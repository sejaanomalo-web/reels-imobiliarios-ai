# QA — ATIVO-D1229-08 · "O cliente que adiou" (Esteira Editorial Diária · grade 29/12/2026 08h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-29/ATIVO-D1229-08_o_cliente_que_adiou.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território AGORA (pesquisa Brain divulgada em 22/12/2026, Condomínio Interativo) · PUSH. Modelo: **Planta técnica**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Condomínio Interativo, 'Intenção de alugar imóvel cai de 26% para 16% no Brasil' (22/12/2026), com dados da Brain Inteligência Estratégica (800 entrevistas em dezembro, margem 3,46 p.p., para locação; 1.200 entrevistas entre outubro e dezembro, margem 2,83 p.p., para compra; renda familiar acima de R$ 2.500). A fala usa só esses números.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D1229-08/narration_source.wav`.
- Narração 40.1 s · 204 palavras/min · ASR 0.915 (119/136). Vídeo 42.4 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): cento, dezesseis, dois, nove, por, seis, trinta, vinte.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T04**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.04 LUFS, TP -2.98 dBTP, LRA 2.60; narração -19.19 · trilha -36.75 · efeitos -40.12 LUFS; 25 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 42.41 s (timeline 42.40 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.05 LUFS
OK   True peak ≤ -1 dBTP → -2.94 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 23.25, "duration": 42.41, "video_bitrate_kbps": 4123, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folha revisada 2×; câmera inicial recentrada (gráfico cortado) e porta da virada maior.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 23.4% de quadros parados, maior trecho parado 1.9 s, movimento médio 1.62.

## Cenas
1. Gancho — barras em cota: alugar 26% (set) → 16% (dez), cota −10 pontos.
2. Fonte Brain 22/12 e compra em até 1 ano 33% → 29%.
3. A linha da DECISÃO empurrada para MAIS LONGE.
4. Virada — porta entreaberta, ADIOU ≠ DESISTIU; cartão FICHA.
5. Método — ficha ilustrativa: quando pretende mudar, data anotada, voltar na data, o que mudou.
6. Desfecho — quem adiou volta; você está lá.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1229-08 --source episodes/ATIVO-D1229-08/narration_source.wav && python3 tools/build_audio.py ATIVO-D1229-08 && bash tools/render_episode.sh ATIVO-D1229-08
```
