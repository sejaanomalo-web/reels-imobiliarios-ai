# QA — ATIVO-D0121-18 · "O cartão que nasceu num semáforo" (Esteira Editorial Diária · grade 21/01/2027 18h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-21/ATIVO-D0121-18_o_cartao_que_nasceu_num_semaforo.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território HISTÓRIA QUE ENSINA (Copa de 1966 e Ken Aston; fontes: Wikipedia e History.com). · PULL. Modelo: **Maquete 3D**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Wikipedia (Ken Aston) e History.com, lidos em 26/12/2026: jogo Inglaterra x Argentina de 1966, árbitro alemão que não falava espanhol, jogador expulso que não entendeu de imediato e ficou de 7 a 10 minutos em campo; semáforo em Kensington High Street; cartões usados pela primeira vez na Copa de 1970. As fontes divergem sobre o primeiro vermelho (1970 previsto, 1974 mostrado).

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0121-18/narration_source.wav`.
- Narração 52.6 s · 153 palavras/min · ASR 0.989 (132/134). Vídeo 54.9 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): para.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T04**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.17 LUFS, TP -3.00 dBTP, LRA 3.50; narração -18.49 · trilha -36.33 · efeitos -40.09 LUFS; 20 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 54.93 s (timeline 54.93 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.18 LUFS
OK   True peak ≤ -1 dBTP → -2.97 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 19.22, "duration": 54.93, "video_bitrate_kbps": 2537, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 49.3% de quadros parados, maior trecho parado 1.8 s, movimento médio 1.65.

## Cenas
1. Gancho — o cartão amarelo nasceu num semáforo.
2. O juiz alemão, o jogador argentino e a expulsão que ninguém entendeu.
3. O chefe dos árbitros para no sinal e tem a ideia.
4. Virada — o aviso já existia, faltava todo mundo entender.
5. Hoje: verde, amarelo e vermelho no andamento, com quem resolve e até quando.
6. Desfecho — aviso bom se lê de longe.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0121-18 --source episodes/ATIVO-D0121-18/narration_source.wav && python3 tools/build_audio.py ATIVO-D0121-18 && bash tools/render_episode.sh ATIVO-D0121-18
```
