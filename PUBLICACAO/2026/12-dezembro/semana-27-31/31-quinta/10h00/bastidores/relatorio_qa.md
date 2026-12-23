# QA — ATIVO-D1231-10 · "O grupo da família" (Esteira Editorial Diária · grade 31/12/2026 10h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-31/ATIVO-D1231-10_o_grupo_da_familia.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território CORRETOR NA VIDA REAL (situação ilustrativa; aplicativo genérico, sem marca) · PULL. Modelo: **Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Situação de rotina, ilustrativa; sem dados. O número doze é da cena, não de pesquisa.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D1231-10/narration_source.wav`.
- Narração 38.2 s · 185 palavras/min · ASR 0.992 (117/118). Vídeo 40.6 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T05**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.22 LUFS, TP -2.98 dBTP, LRA 2.70; narração -18.77 · trilha -38.37 · efeitos -40.52 LUFS; 25 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 40.58 s (timeline 40.57 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.23 LUFS
OK   True peak ≤ -1 dBTP → -2.72 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 22.0, "duration": 40.58, "video_bitrate_kbps": 4075, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folha revisada com o tempo real da voz; resumo da visita ampliado; acento da capa separado da linha de cima.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_036.png: luminância média 48 (≤ 45) / rodapé 4 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 9.1% de quadros parados, maior trecho parado 1.1 s, movimento médio 4.64.

## Cenas
1. Gancho — a visita feliz: ADOREI!
2. A foto cai no grupo FAMÍLIA; 12 opiniões em uma hora.
3. Cada um com a sua: achei caro, é longe, conheço um melhor.
4. NINGUÉM VISITOU.
5. O cliente volta em dúvida e não sabe responder.
6. Virada — opinião no grupo é falta de informação.
7. Método — RESUMO DA VISITA em quatro linhas.
8. Desfecho — o próprio cliente explica.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1231-10 --source episodes/ATIVO-D1231-10/narration_source.wav && python3 tools/build_audio.py ATIVO-D1231-10 && bash tools/render_episode.sh ATIVO-D1231-10
```
