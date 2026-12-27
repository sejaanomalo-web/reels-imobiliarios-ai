# QA — ATIVO-D0123-21 · "O preço baixou. Quem precisa saber primeiro?" (Esteira Editorial Diária · grade 23/01/2027 21h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-23/ATIVO-D0123-21_o_preco_baixou_quem_sabe.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território IDEIA QUE MUDA O JOGO. · PUSH. Modelo: **Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Método de rotina, autoral. Valores ilustrativos. Sem dado estatístico.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0123-21/narration_source.wav`.
- Narração 39.8 s · 176 palavras/min · ASR 1.000 (117/117). Vídeo 42.1 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T02**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.09 LUFS, TP -2.96 dBTP, LRA 3.20; narração -16.66 · trilha -38.12 · efeitos -40.48 LUFS; 22 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 42.13 s (timeline 42.13 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.11 LUFS
OK   True peak ≤ -1 dBTP → -2.74 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 19.9, "duration": 42.13, "video_bitrate_kbps": 3516, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_038.png: luminância média 47 (≤ 45) / rodapé 4 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 10.7% de quadros parados, maior trecho parado 0.8 s, movimento médio 5.94.

## Cenas
1. Gancho — O preço do imóvel baixou. Quem precisa saber primeiro?
2. Take 01 — o que todo mundo faz.
3. Take 02 — quem já esteve lá.
4. Virada — por que ela não volta sozinha.
5. Take 03 — a ordem e a mensagem.
6. Desfecho — a que o não respondia.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0123-21 --source episodes/ATIVO-D0123-21/narration_source.wav && python3 tools/build_audio.py ATIVO-D0123-21 && bash tools/render_episode.sh ATIVO-D0123-21
```
