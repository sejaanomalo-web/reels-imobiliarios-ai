# QA — ATIVO-D0110-21 · "Posso parar de te mandar imóveis?" (Esteira Editorial Diária · grade 10/01/2027 21h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-10/ATIVO-D0110-21_posso_parar.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território IDEIA QUE MUDA O JOGO (mensagem e nome ilustrativos) · PUSH. Modelo: **Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Método prático e exemplo ilustrativo, sem dado estatístico.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0110-21/narration_source.wav`.
- Narração 36.8 s · 165 palavras/min · ASR 0.985 (99/101). Vídeo 39.1 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): Paro, as.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T02**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -14.97 LUFS, TP -2.98 dBTP, LRA 2.80; narração -17.60 · trilha -38.40 · efeitos -40.34 LUFS; 22 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 39.10 s (timeline 39.10 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -14.99 LUFS
OK   True peak ≤ -1 dBTP → -2.72 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 18.84, "duration": 39.1, "video_bitrate_kbps": 3592, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; NÃO, OBRIGADA e o texto da mensagem reduzidos (estouravam o cartão).
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_035.png: luminância média 47 (≤ 45) / rodapé 4 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 13.6% de quadros parados, maior trecho parado 0.9 s, movimento médio 3.98.

## Cenas
1. Gancho — POSSO PARAR DE TE MANDAR IMÓVEIS?
2. Parece desistência; as últimas três mensagens.
3. Cordas de cobrança × porta de saída.
4. Virada — os dois botões ficam fáceis.
5. O texto para a Marina.
6. Se ela pedir, pare de verdade.
7. Desfecho — um NÃO claro × dez visualizadas.
8. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0110-21 --source episodes/ATIVO-D0110-21/narration_source.wav && python3 tools/build_audio.py ATIVO-D0110-21 && bash tools/render_episode.sh ATIVO-D0110-21
```
