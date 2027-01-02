# QA — ATIVO-D0303-21 · "Comprovante não é dinheiro" (Esteira Editorial Diária · grade 03/03/2027 21h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-03-03/ATIVO-D0303-21_comprovante_nao_e_dinheiro.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território IDEIA QUE MUDA O JOGO. · PUSH. Modelo: **Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Banco Central, plenária do Fórum Pix com o prazo de cancelamento do agendado; Serasa e Tecnoblog, sobre comprovante de agendamento usado em golpe.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0303-21/narration_source.wav`.
- Narração 52.9 s · 166 palavras/min · ASR 0.997 (145/146). Vídeo 55.2 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T02**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.39 LUFS, TP -2.99 dBTP, LRA 3.30; narração -19.56 · trilha -38.19 · efeitos -40.44 LUFS; 22 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 55.25 s (timeline 55.23 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.41 LUFS
OK   True peak ≤ -1 dBTP → -2.95 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 24.13, "duration": 55.25, "video_bitrate_kbps": 3233, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_051.png: luminância média 48 (≤ 45) / rodapé 4 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 24.0% de quadros parados, maior trecho parado 0.9 s, movimento médio 3.52.

## Cenas
1. Gancho — Ele mandou o comprovante. Você entregou a chave. E o dinheiro nunca chegou.
2. Take 01 — a data era a de amanhã.
3. Take 02 — agendado pode ser cancelado.
4. Virada — fez não é chegou.
5. Take 03 — regra do extrato e a frase para avisar.
6. Desfecho — comprovante é foto.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0303-21 --source episodes/ATIVO-D0303-21/narration_source.wav && python3 tools/build_audio.py ATIVO-D0303-21 && bash tools/render_episode.sh ATIVO-D0303-21
```
