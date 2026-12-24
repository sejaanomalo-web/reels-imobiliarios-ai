# QA — ATIVO-D0113-15 · "O limite de velocidade da legenda" (Esteira Editorial Diária · grade 13/01/2027 15h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-13/ATIVO-D0113-15_o_limite_da_legenda.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território FORA DA BOLHA — fonte: Netflix, Brazilian Portuguese Timed Text Style Guide (até 17 caracteres por segundo em programas adultos). Conta do anúncio: 58 caracteres ÷ 17 = 3,4 s. · PUSH. Modelo: **Planta técnica**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Netflix, Brazilian Portuguese Timed Text Style Guide (partnerhelp.netflixstudios.com, artigo 215600497), lido em 23/12/2026: até 17 caracteres por segundo em programas adultos, 42 caracteres por linha; o guia pede priorizar redução e condensação do texto. A frase de exemplo tem 58 caracteres; 58 ÷ 17 = 3,4 segundos.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0113-15/narration_source.wav`.
- Narração 46.0 s · 171 palavras/min · ASR 0.989 (129/131). Vídeo 48.3 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T01**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.14 LUFS, TP -2.94 dBTP, LRA 3.00; narração -18.97 · trilha -37.30 · efeitos -40.04 LUFS; 20 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 48.34 s (timeline 48.33 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.16 LUFS
OK   True peak ≤ -1 dBTP → -2.77 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 24.98, "duration": 48.34, "video_bitrate_kbps": 3872, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; faixa escura atrás dos textos sobre o desenho; frase longa encurtada; rótulo saindo antes do mergulho.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 13.3% de quadros parados, maior trecho parado 1.6 s, movimento médio 2.36.

## Cenas
1. Gancho — legenda de filme com limite, texto do vídeo sem limite.
2. 17 caracteres por segundo; não coube, encolhe.
3. A conta do anúncio: precisa de 3,4 s, ficou 1 s.
4. Virada — ele não ignorou, não deu tempo.
5. Uma ideia por cena e leitura em voz alta.
6. Desfecho — texto que some antes é enfeite.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0113-15 --source episodes/ATIVO-D0113-15/narration_source.wav && python3 tools/build_audio.py ATIVO-D0113-15 && bash tools/render_episode.sh ATIVO-D0113-15
```
