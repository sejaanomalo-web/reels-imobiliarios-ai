# QA — ATIVO-D0108-12 · "E se o seu celular caísse na água?" (Esteira Editorial Diária · grade 08/01/2027 12h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-08/ATIVO-D0108-12_o_celular_na_agua.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território E SE…? (hipótese criativa, sem dado estatístico) · PUSH. Modelo: **Pictograma cinematográfico**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Hipótese criativa, sem dado estatístico.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0108-12/narration_source.wav`.
- Narração 40.3 s · 183 palavras/min · ASR 0.984 (121/123). Vídeo 42.6 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): guarde.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T04**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.20 LUFS, TP -2.94 dBTP, LRA 2.90; narração -18.92 · trilha -37.82 · efeitos -39.11 LUFS; 22 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 42.60 s (timeline 42.60 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.20 LUFS
OK   True peak ≤ -1 dBTP → -2.76 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 14.67, "duration": 42.6, "video_bitrate_kbps": 2493, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; água com corte reto na base; etiqueta CONVERSA fora do quadro; segundo aparelho colado na borda.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 24.9% de quadros parados, maior trecho parado 0.8 s, movimento médio 1.83.

## Cenas
1. Gancho — o celular cai na água.
2. A visita das três e quem ia responder hoje sobem e se apagam.
3. Tudo espalhado: conversa, áudio e foto.
4. Virada — SÓ ELE SABIA.
5. O teste: tela para baixo, lista de memória com nome, imóvel e próximo passo.
6. Copie o que faltou e abra em outro aparelho.
7. Desfecho — o cliente some com a conversa.
8. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0108-12 --source episodes/ATIVO-D0108-12/narration_source.wav && python3 tools/build_audio.py ATIVO-D0108-12 && bash tools/render_episode.sh ATIVO-D0108-12
```
