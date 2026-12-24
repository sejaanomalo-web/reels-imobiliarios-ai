# QA — ATIVO-D0113-18 · "O homem que vendia a ponte" (Esteira Editorial Diária · grade 13/01/2027 18h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-13/ATIVO-D0113-18_o_homem_que_vendia_a_ponte.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território HISTÓRIA QUE ENSINA — fontes: Wikipedia e CrimeReads. A cena da cancela é contada como relato ("contam que"). · PULL. Modelo: **Maquete 3D**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Wikipedia, George C. Parker (documentos falsificados, vítimas tentavam cobrar pedágio e a polícia intervinha; pena de prisão perpétua em 17/12/1928); CrimeReads, sobre o mesmo golpista (várias identidades, Sing Sing em 1928), lidos em 23/12/2026. Parte da história é contada como lenda; por isso a fala usa 'contam que'.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0113-18/narration_source.wav`.
- Narração 40.4 s · 177 palavras/min · ASR 0.979 (117/119). Vídeo 42.8 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): conheça, está.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T04**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -14.95 LUFS, TP -2.97 dBTP, LRA 3.60; narração -18.76 · trilha -35.27 · efeitos -39.88 LUFS; 18 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 42.77 s (timeline 42.77 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -14.96 LUFS
OK   True peak ≤ -1 dBTP → -2.62 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 22.14, "duration": 42.77, "video_bitrate_kbps": 3879, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; selo da capa trocado para HISTÓRIA QUE ENSINA, porque parte do caso é relato.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_037.png: luminância média 49 (≤ 45) / rodapé 14 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 45.4% de quadros parados, maior trecho parado 1.6 s, movimento médio 1.79.

## Cenas
1. Gancho — a ponte à venda não era dele.
2. O falso dono, os papéis e a promessa de pedágio.
3. Contam que o comprador montou a cancela e a polícia chegou.
4. 1928: prisão perpétua.
5. Virada — hoje, a captação sem conferir o dono.
6. A matrícula atualizada, o nome e o outro dono.
7. Desfecho — dono conferido.
8. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0113-18 --source episodes/ATIVO-D0113-18/narration_source.wav && python3 tools/build_audio.py ATIVO-D0113-18 && bash tools/render_episode.sh ATIVO-D0113-18
```
