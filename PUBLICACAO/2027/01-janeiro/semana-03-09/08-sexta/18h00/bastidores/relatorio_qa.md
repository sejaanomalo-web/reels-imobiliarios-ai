# QA — ATIVO-D0108-18 · "A dúvida do estudante" (Esteira Editorial Diária · grade 08/01/2027 18h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-08/ATIVO-D0108-18_a_duvida_do_estudante.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território HISTÓRIA QUE ENSINA (Wikipedia, Citicorp Center engineering crisis) · PULL. Modelo: **Maquete 3D**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Wikipedia, Citicorp Center engineering crisis (com o texto da New Yorker de 1995), lida em 23/12/2026. Ressalvas: o reforço ficou em segredo até 1995, e uma reavaliação do NIST indicou depois que o risco era menor do que se pensava.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0108-18/narration_source.wav`.
- Narração 54.2 s · 166 palavras/min · ASR 0.967 (148/150). Vídeo 56.5 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): 1978, LeMessurier.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T03**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.13 LUFS, TP -2.98 dBTP, LRA 3.00; narração -19.69 · trilha -37.17 · efeitos -40.46 LUFS; 20 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 56.53 s (timeline 56.53 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.14 LUFS
OK   True peak ≤ -1 dBTP → -2.82 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 30.14, "duration": 56.53, "video_bitrate_kbps": 4003, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; torre alta demais, com placas sobre o título; proporção reduzida.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_050.png: luminância média 46 (≤ 45) / rodapé 2 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 56.7% de quadros parados, maior trecho parado 1.6 s, movimento médio 1.43.

## Cenas
1. Gancho — o prédio pronto e o estudante ao telefone.
2. 59 andares, pilares no meio dos lados.
3. A conta refeita: vento na diagonal, emendas fracas, solda à noite.
4. Virada — CONFERIR em vez de defender.
5. A pergunta que se repete: documento, trena, anúncio.
6. Desfecho — quem pergunta muito revisa de graça.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0108-18 --source episodes/ATIVO-D0108-18/narration_source.wav && python3 tools/build_audio.py ATIVO-D0108-18 && bash tools/render_episode.sh ATIVO-D0108-18
```
