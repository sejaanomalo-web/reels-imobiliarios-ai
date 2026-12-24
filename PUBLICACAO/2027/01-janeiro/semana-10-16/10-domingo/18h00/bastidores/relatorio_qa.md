# QA — ATIVO-D0110-18 · "O país que não existia" (Esteira Editorial Diária · grade 10/01/2027 18h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-10/ATIVO-D0110-18_o_pais_que_nao_existia.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território HISTÓRIA QUE ENSINA (Poyais, 1822 e 1823; Wikipedia) · PULL. Modelo: **Maquete 3D**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Wikipedia, Gregor MacGregor (lida em 23/12/2026; cita Sinclair, The Land That Never Was, e The Economist): guia de 355 páginas, cerca de 250 emigrantes em 1822 e 1823, mais da metade morreu.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0110-18/narration_source.wav`.
- Narração 48.1 s · 166 palavras/min · ASR 0.949 (129/133). Vídeo 50.5 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): 1822, Poyais, duzentas, trezentas.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T03**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.00 LUFS, TP -2.94 dBTP, LRA 3.30; narração -18.47 · trilha -36.77 · efeitos -40.59 LUFS; 20 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 50.48 s (timeline 50.47 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.02 LUFS
OK   True peak ≤ -1 dBTP → -2.89 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 21.38, "duration": 50.48, "video_bitrate_kbps": 3127, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; tom sóbrio para as mortes (figuras somem sem efeito); pilha de cédulas incluída; vendedor afastado da borda.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_026.png: luminância média 47 (≤ 45) / rodapé 1 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 49.4% de quadros parados, maior trecho parado 1.7 s, movimento médio 1.68.

## Cenas
1. Gancho — a cidade prometida aparece e some.
2. Poyais — bandeira, dinheiro e o livro com teatro, banco e ópera.
3. A chegada — só mata; mais da metade morreu.
4. Virada — faltava alguém que tivesse ido lá.
5. Hoje — folder, visita ao terreno, gravação da estrada ao lote.
6. Desfecho — pegadas no terreno.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0110-18 --source episodes/ATIVO-D0110-18/narration_source.wav && python3 tools/build_audio.py ATIVO-D0110-18 && bash tools/render_episode.sh ATIVO-D0110-18
```
