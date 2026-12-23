# QA — ATIVO-D0104-21 · "O anúncio da semana inteira" (Esteira Editorial Diária · grade 04/01/2027 21h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-04/ATIVO-D0104-21_o_anuncio_da_semana_inteira.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território IDEIA QUE MUDA O JOGO (lei de Parkinson, ensaio satírico de 1955; tempos sugeridos) · PUSH. Modelo: **Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Wikipedia ('Parkinson's law': ensaio de C. Northcote Parkinson na The Economist, 1955), consultada em 23/12/2026. O ensaio é satírico, não um estudo; os quarenta minutos são sugestão prática. Situação ilustrativa.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0104-21/narration_source.wav`.
- Narração 37.3 s · 180 palavras/min · ASR 0.987 (110/112). Vídeo 39.7 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): lei.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T01**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.09 LUFS, TP -2.94 dBTP, LRA 3.10; narração -18.43 · trilha -38.30 · efeitos -40.26 LUFS; 22 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 39.68 s (timeline 39.67 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.10 LUFS
OK   True peak ≤ -1 dBTP → -2.85 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 21.81, "duration": 39.68, "video_bitrate_kbps": 4136, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; sexta aparecia por pouco tempo; 40 MINUTOS cobria a legenda.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_036.png: luminância média 47 (≤ 45) / rodapé 4 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 7.1% de quadros parados, maior trecho parado 0.9 s, movimento médio 4.34.

## Cenas
1. Gancho — de segunda a sexta num anúncio.
2. Trocou a foto, mudou o título.
3. Voltou para A PRIMEIRA FOTO.
4. LEI DE PARKINSON: a tarefa enche a semana.
5. Virada — não precisava, SÓ TINHA uma semana.
6. 40 minutos: 10 fotos, 20 texto, 10 conferir.
7. Tocou, NO AR; amanhã melhora.
8. Desfecho — ponha hora para acabar.
9. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0104-21 --source episodes/ATIVO-D0104-21/narration_source.wav && python3 tools/build_audio.py ATIVO-D0104-21 && bash tools/render_episode.sh ATIVO-D0104-21
```
