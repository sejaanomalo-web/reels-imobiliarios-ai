# QA — ATIVO-D0125-21 · "O seguro que não cobre a geladeira" (Esteira Editorial Diária · grade 25/01/2027 21h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-25/ATIVO-D0125-21_o_seguro_que_nao_cobre_a_geladeira.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território IDEIA QUE MUDA O JOGO. · PUSH. Modelo: **Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Código Civil, art. 1.346 (seguro obrigatório de toda a edificação) e textos do SíndicoNet, CQCS (08/12/2026) e Revista Apólice consultados em 26/12/2026: móveis, eletrodomésticos e objetos do morador não estão cobertos automaticamente. Coberturas variam por apólice (dito na fala).

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0125-21/narration_source.wav`.
- Narração 42.1 s · 181 palavras/min · ASR 1.000 (127/127). Vídeo 44.4 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T02**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.09 LUFS, TP -2.99 dBTP, LRA 3.50; narração -19.38 · trilha -38.54 · efeitos -40.30 LUFS; 21 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 44.44 s (timeline 44.43 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.10 LUFS
OK   True peak ≤ -1 dBTP → -2.97 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 21.71, "duration": 44.44, "video_bitrate_kbps": 3645, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_040.png: luminância média 47 (≤ 45) / rodapé 4 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 16.0% de quadros parados, maior trecho parado 0.7 s, movimento médio 7.15.

## Cenas
1. Gancho — O prédio do seu cliente tem seguro. A geladeira dele, provavelmente não.
2. Take 01 — a linha no boleto.
3. Take 02 — de quem é aquele seguro.
4. Virada — quando ele descobre.
5. Take 03 — a frase, a apólice e a escolha.
6. Desfecho — chave e aviso.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0125-21 --source episodes/ATIVO-D0125-21/narration_source.wav && python3 tools/build_audio.py ATIVO-D0125-21 && bash tools/render_episode.sh ATIVO-D0125-21
```
