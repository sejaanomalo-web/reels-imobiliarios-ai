# QA — ATIVO-D0302-18 · "A caixa que ninguém abre" (Esteira Editorial Diária · grade 02/03/2027 18h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-03-02/ATIVO-D0302-18_a_caixa_que_ninguem_abre.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território HISTÓRIA QUE ENSINA (fontes na Parte A do roteiro). · PULL. Modelo: **Planta técnica**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- The Geography of Transport Systems, sobre o Ideal X e o custo por tonelada; Smithsonian Magazine, texto de Marc Levinson; Museu Marítimo da Austrália, sobre a carga antes da caixa.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0302-18/narration_source.wav`.
- Narração 58.0 s · 171 palavras/min · ASR 0.982 (162/165). Vídeo 60.3 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): Malcom, feche.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T04**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.09 LUFS, TP -2.78 dBTP, LRA 3.40; narração -19.59 · trilha -37.03 · efeitos -40.43 LUFS; 23 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 60.35 s (timeline 60.33 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.10 LUFS
OK   True peak ≤ -1 dBTP → -2.77 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 32.08, "duration": 60.35, "video_bitrate_kbps": 3992, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 12.6% de quadros parados, maior trecho parado 1.6 s, movimento médio 2.38.

## Cenas
1. Gancho — Antes de mil novecentos e cinquenta e seis, encher um navio levava dias. Saco por saco, na mão.
2. Take 01 — mexiam em tudo a cada parada.
3. Take 02 — uma caixa só e o custo despencou.
4. Virada — todos pedem os mesmos papéis.
5. Take 03 — cinco papéis e um link.
6. Desfecho — a caixa viaja fechada.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0302-18 --source episodes/ATIVO-D0302-18/narration_source.wav && python3 tools/build_audio.py ATIVO-D0302-18 && bash tools/render_episode.sh ATIVO-D0302-18
```
