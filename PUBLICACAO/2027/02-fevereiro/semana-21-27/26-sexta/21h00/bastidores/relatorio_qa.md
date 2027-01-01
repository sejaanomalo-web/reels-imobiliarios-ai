# QA — ATIVO-D0226-21 · "O dono que já morreu" (Esteira Editorial Diária · grade 26/02/2027 21h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-02-26/ATIVO-D0226-21_o_dono_que_ja_morreu.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território IDEIA QUE MUDA O JOGO. · PUSH. Modelo: **Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Código Civil, artigos 1.784, 1.791 e 1.793, sobre herança e venda de bem antes da partilha; CNJ, norma 571 de 2024, sobre inventário e venda por escritura; cena fictícia.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0226-21/narration_source.wav`.
- Narração 47.0 s · 180 palavras/min · ASR 1.000 (141/141). Vídeo 49.3 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T02**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.13 LUFS, TP -2.99 dBTP, LRA 2.70; narração -18.27 · trilha -38.17 · efeitos -40.30 LUFS; 22 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 49.30 s (timeline 49.30 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.13 LUFS
OK   True peak ≤ -1 dBTP → -2.97 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 21.54, "duration": 49.3, "video_bitrate_kbps": 3233, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_045.png: luminância média 47 (≤ 45) / rodapé 4 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 17.1% de quadros parados, maior trecho parado 0.8 s, movimento médio 3.37.

## Cenas
1. Gancho — O dono desta casa morreu há seis anos. E o anúncio está no ar.
2. Take 01 — a filha diz que é nossa.
3. Take 02 — o nome do pai e os irmãos.
4. Virada — uma pergunta antes da foto.
5. Take 03 — matrícula, inventário e herdeiros.
6. Desfecho — a família inteira.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0226-21 --source episodes/ATIVO-D0226-21/narration_source.wav && python3 tools/build_audio.py ATIVO-D0226-21 && bash tools/render_episode.sh ATIVO-D0226-21
```
