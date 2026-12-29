# QA — ATIVO-D0211-21 · "Trinta segundos no relógio" (Esteira Editorial Diária · grade 11/02/2027 21h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-02-11/ATIVO-D0211-21_trinta_segundos_no_relogio.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território IDEIA QUE MUDA O JOGO. · PUSH. Modelo: **Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Exercício autoral. Sem dado estatístico.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0211-21/narration_source.wav`.
- Narração 41.7 s · 156 palavras/min · ASR 0.995 (107/108). Vídeo 44.0 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): os.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T02**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.10 LUFS, TP -3.00 dBTP, LRA 2.40; narração -17.45 · trilha -38.16 · efeitos -40.57 LUFS; 24 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 44.01 s (timeline 44.00 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.11 LUFS
OK   True peak ≤ -1 dBTP → -2.94 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 19.83, "duration": 44.01, "video_bitrate_kbps": 3342, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_040.png: luminância média 47 (≤ 45) / rodapé 4 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 17.8% de quadros parados, maior trecho parado 0.8 s, movimento médio 3.67.

## Cenas
1. Gancho — Trinta segundos no relógio. Qual é o condomínio do último imóvel que você mostrou?
2. Take 01 — conversa, galeria, caderno.
3. Take 02 — chave e autorização.
4. Virada — não sabe onde está.
5. Take 03 — três imóveis, um lugar, a mesma ordem.
6. Desfecho — como se não tivesse.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0211-21 --source episodes/ATIVO-D0211-21/narration_source.wav && python3 tools/build_audio.py ATIVO-D0211-21 && bash tools/render_episode.sh ATIVO-D0211-21
```
