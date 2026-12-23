# QA — ATIVO-D0106-15 · "Quem se afoga não grita" (Esteira Editorial Diária · grade 06/01/2027 15h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-06/ATIVO-D0106-15_quem_se_afoga_nao_grita.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território FORA DA BOLHA (Wikipedia, Instinctive drowning response; Frank Pia, 1971 e 1974) · PUSH. Modelo: **Pictograma cinematográfico**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Wikipedia, Instinctive drowning response (Frank Pia, filme On Drowning, 1971, e artigo Observations on the drowning of nonswimmers, 1974; Irish Times, 2010), lida em 23/12/2026.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0106-15/narration_source.wav`.
- Narração 39.9 s · 166 palavras/min · ASR 0.964 (107/110). Vídeo 42.2 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): abra, acena.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T04**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -14.97 LUFS, TP -2.94 dBTP, LRA 3.60; narração -19.11 · trilha -37.42 · efeitos -38.74 LUFS; 21 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 42.22 s (timeline 42.20 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -14.98 LUFS
OK   True peak ≤ -1 dBTP → -2.14 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 14.23, "duration": 42.22, "video_bitrate_kbps": 2434, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; braços sumindo na água; lua colada no balão; guarda-sol sobre as pessoas; sobra de título na troca.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 29.0% de quadros parados, maior trecho parado 0.9 s, movimento médio 1.57.

## Cenas
1. Gancho — QUEM SE AFOGA NÃO GRITA, na linha da água.
2. NEM ACENA; os braços empurram a água.
3. NÃO SOBRA AR.
4. As filmagens de 1971.
5. De longe, parece brincadeira.
6. Virada — o cliente também NÃO AVISA: do áudio ao ok.
7. PROCURE QUEM ENCURTOU; outro anúncio, não; LIGUE.
8. Desfecho — cuide de quem FICOU QUIETO.
9. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0106-15 --source episodes/ATIVO-D0106-15/narration_source.wav && python3 tools/build_audio.py ATIVO-D0106-15 && bash tools/render_episode.sh ATIVO-D0106-15
```
