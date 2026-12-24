# QA — ATIVO-D0111-15 · "O livro na estante errada" (Esteira Editorial Diária · grade 11/01/2027 15h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-11/ATIVO-D0111-15_o_livro_na_estante_errada.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território FORA DA BOLHA (Purdue University, Judith M. Nixon, lido em 23/12/2026; anos intermediários e nomes ilustrativos) · PUSH. Modelo: **Planta técnica**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Purdue University, Judith M. Nixon, 'The Right Book on the Right Shelf: Missing and Misshelved Books' (resumo em docs.lib.purdue.edu/lib_fsdocs/1), lido em 23/12/2026: um em cada cinco livros não era encontrado; 20% sumidos ou fora do lugar; após cinco anos de inventário anual com leitor de código, fora do lugar de 11,6% para 3,1% e sumidos de 5,6% para menos de 0,5%.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0111-15/narration_source.wav`.
- Narração 46.3 s · 161 palavras/min · ASR 0.992 (124/124). Vídeo 48.7 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T01**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.12 LUFS, TP -2.97 dBTP, LRA 3.60; narração -19.71 · trilha -37.13 · efeitos -40.12 LUFS; 20 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 48.68 s (timeline 48.67 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.13 LUFS
OK   True peak ≤ -1 dBTP → -2.72 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 26.91, "duration": 48.68, "video_bitrate_kbps": 4162, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; rótulo da estante 9 afastado do selo.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 13.4% de quadros parados, maior trecho parado 1.6 s, movimento médio 2.89.

## Cenas
1. Gancho — um livro em cada cinco.
2. Ficha na estante 4, livro na 9.
3. Conferência anual: de 11,6% para 3,1%.
4. Virada — o vão na estante.
5. Três anotações viram uma ficha.
6. Dez minutos por semana.
7. Desfecho — no lugar.
8. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0111-15 --source episodes/ATIVO-D0111-15/narration_source.wav && python3 tools/build_audio.py ATIVO-D0111-15 && bash tools/render_episode.sh ATIVO-D0111-15
```
