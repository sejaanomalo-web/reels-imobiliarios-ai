# QA — ATIVO-D0123-10 · "Quarenta minutos de atraso" (Esteira Editorial Diária · grade 23/01/2027 10h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-23/ATIVO-D0123-10_quarenta_minutos_de_atraso.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território CORRETOR NA VIDA REAL (cena ilustrativa, sem dado estatístico). · PULL. Modelo: **Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Situação de rotina, ilustrativa. Sem dado estatístico.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0123-10/narration_source.wav`.
- Narração 43.3 s · 158 palavras/min · ASR 0.946 (106/114). Vídeo 45.6 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): meia, quinze, tô.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T05**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.17 LUFS, TP -2.94 dBTP, LRA 3.50; narração -20.45 · trilha -37.90 · efeitos -40.32 LUFS; 24 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 45.61 s (timeline 45.60 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.19 LUFS
OK   True peak ≤ -1 dBTP → -2.81 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 22.26, "duration": 45.61, "video_bitrate_kbps": 3643, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_041.png: luminância média 47 (≤ 45) / rodapé 4 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 16.7% de quadros parados, maior trecho parado 0.9 s, movimento médio 4.92.

## Cenas
1. Gancho — quarenta minutos de atraso: corretor e proprietário na sala vazia.
2. Conversa fiada sobre o piso; o celular diz tô chegando pela terceira vez.
3. O cliente chega e o proprietário precisa sair.
4. Virada — o que faltou foi combinar até quando esperar.
5. Mensagem da véspera: das 10h às 10h30, com limite de 10h15.
6. Desfecho — ninguém preso esperando.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0123-10 --source episodes/ATIVO-D0123-10/narration_source.wav && python3 tools/build_audio.py ATIVO-D0123-10 && bash tools/render_episode.sh ATIVO-D0123-10
```
