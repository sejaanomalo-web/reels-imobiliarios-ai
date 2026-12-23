# QA — ATIVO-D1230-21 · "O cliente era você" (Esteira Editorial Diária · grade 30/12/2026 21h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-30/ATIVO-D1230-21_o_cliente_era_voce.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território IDEIA QUE MUDA O JOGO (cliente oculto no próprio atendimento; sem dado citado) · PUSH. Modelo: **Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Cliente oculto (mystery shopping) é prática comum no varejo e em serviços; a fala não cita números.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D1230-21/narration_source.wav`.
- Narração 41.3 s · 187 palavras/min · ASR 0.996 (128/129). Vídeo 43.7 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T05**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.11 LUFS, TP -2.92 dBTP, LRA 5.20; narração -19.00 · trilha -38.37 · efeitos -40.27 LUFS; 23 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 43.67 s (timeline 43.67 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.13 LUFS
OK   True peak ≤ -1 dBTP → -2.69 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 23.21, "duration": 43.67, "video_bitrate_kbps": 3990, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folha revisada 2×; etiquetas rebaixadas (encostavam no título).
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_039.png: luminância média 47 (≤ 45) / rodapé 4 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 11.9% de quadros parados, maior trecho parado 0.7 s, movimento médio 3.62.

## Cenas
1. Gancho — quanto tempo leva o seu atendimento?
2. O que você vê: a agenda em ordem.
3. Do outro lado: esperando, pergunta sem resposta, anúncio sem preço.
4. Como funciona o cliente oculto.
5. Virada e método — uma vez por mês, um amigo chama no seu anúncio; três anotações.
6. Desfecho — uma conversa que o cliente gosta de ter.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1230-21 --source episodes/ATIVO-D1230-21/narration_source.wav && python3 tools/build_audio.py ATIVO-D1230-21 && bash tools/render_episode.sh ATIVO-D1230-21
```
