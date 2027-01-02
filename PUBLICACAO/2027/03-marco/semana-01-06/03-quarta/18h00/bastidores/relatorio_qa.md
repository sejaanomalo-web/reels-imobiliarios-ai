# QA — ATIVO-D0303-18 · "O hotel que perdeu o motivo" (Esteira Editorial Diária · grade 03/03/2027 18h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-03-03/ATIVO-D0303-18_o_hotel_que_perdeu_o_motivo.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território HISTÓRIA QUE ENSINA (fontes na Parte A do roteiro). · PULL. Modelo: **Planta técnica**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Diário do Rio, história do Quitandinha; Petrópolis Convention, perfil do palácio com o decreto de abril de 1946; Agência Senado, arquivo sobre o fim dos cassinos.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0303-18/narration_source.wav`.
- Narração 53.8 s · 177 palavras/min · ASR 0.991 (157/159). Vídeo 56.2 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): continuou.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T04**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.45 LUFS, TP -2.96 dBTP, LRA 3.40; narração -20.06 · trilha -37.05 · efeitos -40.49 LUFS; 22 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 56.17 s (timeline 56.17 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.47 LUFS
OK   True peak ≤ -1 dBTP → -2.89 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 30.36, "duration": 56.17, "video_bitrate_kbps": 4062, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 10.2% de quadros parados, maior trecho parado 1.7 s, movimento médio 2.24.

## Cenas
1. Gancho — Um hotel com quatrocentos e quarenta apartamentos perdeu o motivo por causa de uma assinatura.
2. Take 01 — o hotel montado em volta do cassino.
3. Take 02 — o jogo proibido dois anos depois.
4. Virada — imóvel de um motivo só.
5. Take 03 — mais dois motivos e a conta com vazio.
6. Desfecho — o segundo segura.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0303-18 --source episodes/ATIVO-D0303-18/narration_source.wav && python3 tools/build_audio.py ATIVO-D0303-18 && bash tools/render_episode.sh ATIVO-D0303-18
```
