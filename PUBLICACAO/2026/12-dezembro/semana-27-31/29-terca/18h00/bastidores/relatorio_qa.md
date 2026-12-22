# QA — ATIVO-D1229-18 · "As janelas tapadas" (Esteira Editorial Diária · grade 29/12/2026 18h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-29/ATIVO-D1229-18_as_janelas_tapadas.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território HISTÓRIA QUE ENSINA (imposto sobre janelas, Inglaterra 1696–1851; National Archives, Lincoln Institute) · PUSH. Modelo: **Maquete 3D**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- The National Archives (UK), 'Window tax' (introduzido em 1696; pessoas fecharam janelas com tijolos para não pagar); Lincoln Institute of Land Policy, 'The Window Tax' (isenção abaixo de 10 janelas no início); revogação em 24/07/1851 (Wikipedia, 'Window tax'). Maquete ilustrativa.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D1229-18/narration_source.wav`.
- Narração 50.4 s · 154 palavras/min · ASR 0.931 (115/129). Vídeo 52.7 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): cinquenta, mil, noventa, oitocentos, seis, seiscentos.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T02**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.00 LUFS, TP -2.98 dBTP, LRA 3.50; narração -19.74 · trilha -37.51 · efeitos -40.72 LUFS; 24 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 52.67 s (timeline 52.67 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.01 LUFS
OK   True peak ≤ -1 dBTP → -1.64 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 27.42, "duration": 52.67, "video_bitrate_kbps": 3902, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folha revisada 2×; câmera recuada e placas rebaixadas (cobriam o título); todas as janelas acendem no imposto.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_045.png: luminância média 53 (≤ 45) / rodapé 2 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 38.2% de quadros parados, maior trecho parado 1.9 s, movimento médio 1.82.

## Cenas
1. Gancho — três fachadas de argila com janelas.
2. 1696: as janelas acendem em vermelho (o imposto conta cada uma).
3. Janelas tapadas com tijolo; 1851, o imposto acaba e elas ficam.
4. Virada — o comprador diante da casa do meio: por que isto é assim?
5. Método — corretor e proprietário: o que foi reformado; parede, cômodo, área; a ficha acende.
6. Desfecho — a casa do meio acende: a história do imóvel.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1229-18 --source episodes/ATIVO-D1229-18/narration_source.wav && python3 tools/build_audio.py ATIVO-D1229-18 && bash tools/render_episode.sh ATIVO-D1229-18
```
