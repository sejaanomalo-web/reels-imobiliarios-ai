# QA — ATIVO-D0104-15 · "A música na mesa" (Esteira Editorial Diária · grade 04/01/2027 15h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-04/ATIVO-D0104-15_a_musica_na_mesa.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território FORA DA BOLHA (Elizabeth Newton, Stanford, 1990, por Wikipedia e Temple Law; anúncio ilustrativo) · PUSH. Modelo: **Pictograma cinematográfico**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Experimento de Elizabeth Newton (tese, Stanford, 1990), via Wikipedia ('Curse of knowledge') e Temple Law ('Brain Lessons: Tappers and the Curse of Knowledge'), consultadas em 23/12/2026: previsão de cerca de 50%, 3 de 120 músicas reconhecidas. Dados por fontes secundárias.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0104-15/narration_source.wav`.
- Narração 43.8 s · 152 palavras/min · ASR 0.982 (110/111). Vídeo 46.1 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): Batuque.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T04**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -14.92 LUFS, TP -2.94 dBTP, LRA 3.50; narração -19.30 · trilha -37.07 · efeitos -38.99 LUFS; 20 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 46.10 s (timeline 46.10 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -14.94 LUFS
OK   True peak ≤ -1 dBTP → -2.86 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 17.31, "duration": 46.1, "video_bitrate_kbps": 2740, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; pílula cobria a figura no gancho.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 37.0% de quadros parados, maior trecho parado 0.9 s, movimento médio 1.31.

## Cenas
1. Gancho — quem batuca ouve a música.
2. O teste: aposta de metade.
3. 120 músicas, SÓ 3 reconhecidas.
4. Virada — música na cabeça dele, batidas para o outro.
5. O anúncio também batuca: elogios vagos.
6. Elogio vira padaria na esquina, sol na sala, longe da rua.
7. Desfecho — agora ele ouve a música.
8. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0104-15 --source episodes/ATIVO-D0104-15/narration_source.wav && python3 tools/build_audio.py ATIVO-D0104-15 && bash tools/render_episode.sh ATIVO-D0104-15
```
