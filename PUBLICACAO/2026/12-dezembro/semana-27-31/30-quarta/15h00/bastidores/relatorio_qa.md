# QA — ATIVO-D1230-15 · "A hora de voltar" (Esteira Editorial Diária · grade 30/12/2026 15h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-30/ATIVO-D1230-15_a_hora_de_voltar.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território FORA DA BOLHA (Everest, 10 e 11/05/1996; History.com, Advnture, Wikipedia) · PUSH. Modelo: **Planta técnica**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- History.com ('The single deadliest day for climbers on Mount Everest'); Advnture ('What was the 1996 Everest disaster?'); Wikipedia (1996 Mount Everest disaster; Rob Hall). Páginas lidas em 22/12/2026. Rob Hall fixou 14h (algumas fontes dizem 13h); Scott Fischer NÃO parece ter fixado hora firme, por isso a fala diz 'uma expedição'. Às 14h muitos ainda não tinham chegado ao cume; History.com cita chegadas até 15h30. Oito mortos em 10 e 11/05/1996, somando as faces sudeste (5) e nordeste (3): a fala diz 'na montanha', sem atribuir todas à hora de voltar. Sem nomes na fala.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D1230-15/narration_source.wav`.
- Narração 46.5 s · 156 palavras/min · ASR 1.000 (121/121). Vídeo 48.8 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T04**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.26 LUFS, TP -2.97 dBTP, LRA 3.00; narração -19.84 · trilha -35.98 · efeitos -40.42 LUFS; 25 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 48.81 s (timeline 48.80 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.28 LUFS
OK   True peak ≤ -1 dBTP → -2.82 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 26.98, "duration": 48.81, "video_bitrate_kbps": 4160, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folha revisada com o tempo real; tragédia tratada sem nomes nem pessoas; prazo de 60 dias marcado como exemplo.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 18.3% de quadros parados, maior trecho parado 1.9 s, movimento médio 1.57.

## Cenas
1. Gancho — o corte da montanha e a linha HORA DE VOLTAR.
2. 1996 — às 14h, todo mundo volta.
3. A rota passa da linha; vem a tempestade.
4. Virada — decide-se antes de subir.
5. Método — captação com data de revisão do preço (exemplo: 60 dias).
6. Desfecho — decidido antes, combinado.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1230-15 --source episodes/ATIVO-D1230-15/narration_source.wav && python3 tools/build_audio.py ATIVO-D1230-15 && bash tools/render_episode.sh ATIVO-D1230-15
```
