# QA — ATIVO-D0109-21 · "Me manda uma foto da sua cozinha" (Esteira Editorial Diária · grade 09/01/2027 21h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-09/ATIVO-D0109-21_foto_da_sua_cozinha.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território IDEIA QUE MUDA O JOGO (método prático, sem dado estatístico) · PUSH. Modelo: **Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Cena e exemplo ilustrativos, sem dado estatístico.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0109-21/narration_source.wav`.
- Narração 41.9 s · 182 palavras/min · ASR 0.992 (126/127). Vídeo 44.2 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): outro.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T02**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.02 LUFS, TP -2.97 dBTP, LRA 3.10; narração -19.01 · trilha -37.98 · efeitos -40.32 LUFS; 22 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 44.20 s (timeline 44.20 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.03 LUFS
OK   True peak ≤ -1 dBTP → -2.65 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 21.29, "duration": 44.2, "video_bitrate_kbps": 3591, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; sofá cortado no cartão; carimbos encostados na legenda.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_040.png: luminância média 47 (≤ 45) / rodapé 4 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 12.9% de quadros parados, maior trecho parado 1.1 s, movimento médio 4.13.

## Cenas
1. Gancho — três cozinhas boas, NENHUMA.
2. BOA? quer dizer o quê.
3. Grande × longe da sala.
4. O pedido: uma foto da sua cozinha.
5. A foto: BATE NA MESA, LOUÇA NO FOGÃO.
6. Virada — ela não sabia explicar.
7. O que procurar: porta que abre inteira e bancada.
8. Repita com o canto que mais incomoda.
9. Desfecho — a pista está na casa de onde ela sai.
10. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0109-21 --source episodes/ATIVO-D0109-21/narration_source.wav && python3 tools/build_audio.py ATIVO-D0109-21 && bash tools/render_episode.sh ATIVO-D0109-21
```
