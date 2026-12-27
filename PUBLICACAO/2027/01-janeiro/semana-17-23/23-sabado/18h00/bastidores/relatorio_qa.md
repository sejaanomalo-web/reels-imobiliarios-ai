# QA — ATIVO-D0123-18 · "A igreja que ficou 137 anos sem licença" (Esteira Editorial Diária · grade 23/01/2027 18h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-23/ATIVO-D0123-18_a_igreja_sem_licenca.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território HISTÓRIA QUE ENSINA (fontes na Parte A do roteiro). · PULL. Modelo: **Planta técnica**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- NPR, The Art Newspaper, Smithsonian Magazine e site da Sagrada Família, lidos em 26/12/2026: obra iniciada em 1882, pedido de 1885 com planta assinada por Gaudí ao conselho de Sant Martí de Provençals, sem resposta segundo a basílica, sem registro de aprovação ou recusa segundo a cidade, e licença entregue em 7 de junho de 2019, 137 anos depois do início.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0123-18/narration_source.wav`.
- Narração 45.4 s · 167 palavras/min · ASR 1.000 (126/126). Vídeo 47.7 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T04**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.15 LUFS, TP -3.00 dBTP, LRA 3.50; narração -17.25 · trilha -36.49 · efeitos -40.33 LUFS; 21 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 47.74 s (timeline 47.73 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.17 LUFS
OK   True peak ≤ -1 dBTP → -2.95 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 24.95, "duration": 47.74, "video_bitrate_kbps": 3918, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 13.0% de quadros parados, maior trecho parado 1.6 s, movimento médio 2.23.

## Cenas
1. Gancho — A igreja mais famosa de Barcelona passou cento e trinta e sete anos em obra sem licença.
2. Take 01 — o pedido de 1885.
3. Take 02 — a obra seguiu mesmo assim.
4. Virada — o que faltou depois do pedido.
5. Take 03 — os pedidos do corretor e a lista.
6. Desfecho — quem não espera.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0123-18 --source episodes/ATIVO-D0123-18/narration_source.wav && python3 tools/build_audio.py ATIVO-D0123-18 && bash tools/render_episode.sh ATIVO-D0123-18
```
