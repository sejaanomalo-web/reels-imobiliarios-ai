# QA — ATIVO-D0115-18 · "Deve estar com os fotógrafos" (Esteira Editorial Diária · grade 15/01/2027 18h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-15/ATIVO-D0115-18_deve_estar_com_os_fotografos.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território HISTÓRIA QUE ENSINA — fontes: Wikipedia, Louis Béroud e Vincenzo Peruggia. Obra representada por moldura abstrata. · PULL. Modelo: **Maquete 3D**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Wikipedia, Louis Béroud e Vincenzo Peruggia, lidos em 23/12/2026: em 22/08/1911 o pintor encontrou quatro ganchos no lugar do quadro, e o chefe da guarda achou que ele estava com os fotógrafos; o furto foi na véspera, por um vidraceiro que tinha trabalhado no museu; o Louvre fechou por uma semana. Smithsonian Magazine e Slate confirmam a demora de mais de um dia.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0115-18/narration_source.wav`.
- Narração 50.7 s · 144 palavras/min · ASR 1.000 (122/122). Vídeo 53.1 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T04**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.06 LUFS, TP -2.98 dBTP, LRA 3.70; narração -19.11 · trilha -36.14 · efeitos -40.25 LUFS; 18 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 53.08 s (timeline 53.07 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.07 LUFS
OK   True peak ≤ -1 dBTP → -2.71 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 26.26, "duration": 53.08, "video_bitrate_kbps": 3697, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; guarda em grafite (sem verde); corretor deslocado para não cobrir o cliente.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_043.png: luminância média 45 (≤ 45) / rodapé 2 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 62.6% de quadros parados, maior trecho parado 1.9 s, movimento médio 1.35.

## Cenas
1. Gancho — o quadro some e ninguém desconfia.
2. O pintor, os quatro ganchos e o chefe da guarda.
3. A véspera: o homem sai com o quadro; museu fechado.
4. Virada — duas palavras: deve estar.
5. Chave, cliente e preço; parar e confirmar.
6. Desfecho — palpite com cara de resposta.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0115-18 --source episodes/ATIVO-D0115-18/narration_source.wav && python3 tools/build_audio.py ATIVO-D0115-18 && bash tools/render_episode.sh ATIVO-D0115-18
```
