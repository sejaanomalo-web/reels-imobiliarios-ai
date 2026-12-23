# QA — ATIVO-D0105-21 · "O desconto que ninguém pediu" (Esteira Editorial Diária · grade 05/01/2027 21h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-05/ATIVO-D0105-21_o_desconto_que_ninguem_pediu.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território IDEIA QUE MUDA O JOGO (Koudenburg, Postmes e Gordijn, 2011, Universidade de Groningen) · PUSH. Modelo: **Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Koudenburg, Postmes & Gordijn, 'Disrupting the flow', Journal of Experimental Social Psychology, 2011; notícia da Universidade de Groningen lida em 23/12/2026: no segundo experimento, quem viu um vídeo de conversa com pausa de 4 segundos relatou mais rejeição. A aplicação ao preço é analogia nossa.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0105-21/narration_source.wav`.
- Narração 37.7 s · 174 palavras/min · ASR 1.000 (109/109). Vídeo 40.0 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T01**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.13 LUFS, TP -2.93 dBTP, LRA 3.50; narração -19.19 · trilha -38.32 · efeitos -40.26 LUFS; 21 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 40.04 s (timeline 40.03 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.15 LUFS
OK   True peak ≤ -1 dBTP → -2.80 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 20.6, "duration": 40.04, "video_bitrate_kbps": 3854, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; preço apertado no balão; legenda cobrindo a cabeça; pergunta sumia antes do fim da frase.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_036.png: luminância média 47 (≤ 45) / rodapé 4 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 13.8% de quadros parados, maior trecho parado 0.7 s, movimento médio 4.28.

## Cenas
1. Gancho — o preço, o silêncio, DOU DESCONTO!
2. 4 segundos viram um NÃO.
3. Groningen, 2011: pausa de 4 s, MAIS REJEIÇÃO.
4. Virada — o cliente está FAZENDO CONTA.
5. BOCA FECHADA; conte até cinco.
6. Como esse valor fica para você? ESPERE.
7. Desfecho — DEIXE COM ELE.
8. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0105-21 --source episodes/ATIVO-D0105-21/narration_source.wav && python3 tools/build_audio.py ATIVO-D0105-21 && bash tools/render_episode.sh ATIVO-D0105-21
```
