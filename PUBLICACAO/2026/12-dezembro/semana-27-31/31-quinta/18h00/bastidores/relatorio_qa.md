# QA — ATIVO-D1231-18 · "A festa do prédio novo" (Esteira Editorial Diária · grade 31/12/2026 18h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-31/ATIVO-D1231-18_a_festa_do_predio_novo.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território HISTÓRIA QUE ENSINA (Times Square Alliance; Wikipedia, 'Times Square Ball'); maquete ilustrativa, fora de escala · PULL. Modelo: **Maquete 3D**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Times Square Alliance (timessquarenyc.org, 'History of the New Year's Eve Ball': celebração desde 1904; bola desde 1907, exceto 1942 e 1943) e Wikipedia ('One Times Square': evento de 31/12/1904 para promover a nova sede, fogos no telhado, repetido até 1907; fogos proibidos pela cidade). Páginas lidas em 23/12/2026. A fala não cita o nome do jornal. 'Quase todo ano' por causa de 1942 e 1943.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D1231-18/narration_source.wav`.
- Narração 48.1 s · 171 palavras/min · ASR 0.985 (135/137). Vídeo 50.5 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): meia, noite.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T02**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.14 LUFS, TP -2.97 dBTP, LRA 3.00; narração -18.96 · trilha -37.54 · efeitos -40.68 LUFS; 22 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 50.48 s (timeline 50.47 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.16 LUFS
OK   True peak ≤ -1 dBTP → -2.59 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 25.32, "duration": 50.48, "video_bitrate_kbps": 3751, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folha revisada 3×; câmera mais alta (o horizonte aparecia); telhado de duas águas corrigido; multidão livre da legenda.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_044.png: luminância média 51 (≤ 45) / rodapé 2 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 47.4% de quadros parados, maior trecho parado 1.7 s, movimento médio 1.68.

## Cenas
1. Gancho — a praça em festa.
2. 1904 — a torre cresce, a multidão chega, fogos no telhado.
3. Fogos proibidos; 1907: a bola de luz desce o mastro.
4. Virada — a mesma data, todo ano: quatro marcos acendem.
5. Método — o dia das chaves do cliente.
6. Desfecho — ele lembra de você.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1231-18 --source episodes/ATIVO-D1231-18/narration_source.wav && python3 tools/build_audio.py ATIVO-D1231-18 && bash tools/render_episode.sh ATIVO-D1231-18
```
