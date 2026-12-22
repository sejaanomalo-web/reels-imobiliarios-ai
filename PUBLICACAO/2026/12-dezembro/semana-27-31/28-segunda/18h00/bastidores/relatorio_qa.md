# QA — ATIVO-D1228-18 · "O túnel de Copacabana" (Esteira Editorial Diária · grade 28/12/2026 18h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-28/ATIVO-D1228-18_o_tunel_de_copacabana.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território HISTÓRIA QUE ENSINA (Túnel Velho, 1892, Botafogo–Copacabana; Diário do Rio, Prefeitura do Rio) · PUSH. Modelo: **Maquete 3D**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Diário do Rio, 'História do Túnel Velho' (1892; ligação Botafogo–Copacabana entre a Real Grandeza e a Siqueira Campos; extensão da linha de bonde; Copacabana pouco habitada e crescimento depois da obra); Prefeitura do Rio (Túnel Velho liga Botafogo a Copacabana); Diário do Rio, 10/11/2026 (bairro 'praticamente deserto' no século XIX). Maquete ilustrativa, fora de escala.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D1228-18/narration_source.wav`.
- Narração 42.4 s · 191 palavras/min · ASR 0.966 (128/135). Vídeo 44.7 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): dois, mil, noventa, oitocentos, parecia.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T02**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.00 LUFS, TP -2.96 dBTP, LRA 1.80; narração -18.18 · trilha -37.58 · efeitos -40.43 LUFS; 24 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 44.72 s (timeline 44.70 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.02 LUFS
OK   True peak ≤ -1 dBTP → -2.71 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 30.3, "duration": 44.72, "video_bitrate_kbps": 5161, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folha revisada 2×: morro dominava o quadro e Botafogo ficava fora da câmera; mundo compactado e placas baixadas.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_035.png: luminância média 45 (≤ 45) / rodapé 3 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 30.0% de quadros parados, maior trecho parado 1.7 s, movimento médio 2.77.

## Cenas
1. Gancho — Copacabana quase vazia, o morro no meio.
2. 1892: o túnel abre e o bonde atravessa (arco de pontos).
3. O caminho ficou curto: casas brotam na praia.
4. Virada: caminho no mapa (vermelho) × caminho real (verde).
5. Método: para onde vai todo dia, em que horário, trajeto naquele horário.
6. Fecho: SÓ PARECIA LONGE; CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1228-18 --source episodes/ATIVO-D1228-18/narration_source.wav && python3 tools/build_audio.py ATIVO-D1228-18 && bash tools/render_episode.sh ATIVO-D1228-18
```
